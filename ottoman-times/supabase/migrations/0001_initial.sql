-- Ottoman Times — Initial Schema
-- Requires: Supabase project with auth schema enabled.
-- Run via: psql or Supabase SQL editor.

set check_function_bodies = off;

-- =========================================================================
-- Enums
-- =========================================================================
create type article_status as enum ('draft', 'published', 'archived');
create type user_role as enum ('reader', 'editor', 'admin');

-- =========================================================================
-- Profiles (extends auth.users)
-- =========================================================================
create table public.profiles (
    id            uuid primary key references auth.users(id) on delete cascade,
    full_name     text not null,
    bio           text,
    avatar_url    text,
    role          user_role not null default 'reader',
    created_at    timestamptz not null default now(),
    updated_at    timestamptz not null default now()
);

-- =========================================================================
-- Categories
-- =========================================================================
create table public.categories (
    id           uuid primary key default gen_random_uuid(),
    slug         text unique not null,
    name_de      text not null,
    name_tr      text,
    name_en      text,
    description  text,
    color        text,
    sort_order   int not null default 0,
    created_at   timestamptz not null default now()
);

-- =========================================================================
-- Tags
-- =========================================================================
create table public.tags (
    id         uuid primary key default gen_random_uuid(),
    slug       text unique not null,
    name       text not null
);

-- =========================================================================
-- Articles
-- =========================================================================
create table public.articles (
    id                  uuid primary key default gen_random_uuid(),
    slug                text unique not null,
    title               text not null,
    title_tr            text,
    title_en            text,
    excerpt             text,
    excerpt_tr          text,
    excerpt_en          text,
    content             text,
    content_tr          text,
    content_en          text,
    featured_image_url  text,
    author_id           uuid references public.profiles(id) on delete set null,
    category_id         uuid references public.categories(id) on delete set null,
    status              article_status not null default 'draft',
    is_featured         boolean not null default false,
    is_breaking         boolean not null default false,
    view_count          int not null default 0,
    published_at        timestamptz,
    created_at          timestamptz not null default now(),
    updated_at          timestamptz not null default now()
);

create index idx_articles_status_published_at on public.articles (status, published_at desc);
create index idx_articles_category on public.articles (category_id);
create index idx_articles_author on public.articles (author_id);
create index idx_articles_featured on public.articles (is_featured) where is_featured;

-- =========================================================================
-- Article <-> Tag (M:N)
-- =========================================================================
create table public.article_tags (
    article_id uuid references public.articles(id) on delete cascade,
    tag_id     uuid references public.tags(id) on delete cascade,
    primary key (article_id, tag_id)
);

-- =========================================================================
-- Comments
-- =========================================================================
create table public.comments (
    id          uuid primary key default gen_random_uuid(),
    article_id  uuid not null references public.articles(id) on delete cascade,
    user_id     uuid references public.profiles(id) on delete set null,
    parent_id   uuid references public.comments(id) on delete cascade,
    author_name text,
    body        text not null check (char_length(body) between 1 and 4000),
    is_hidden   boolean not null default false,
    created_at  timestamptz not null default now()
);
create index idx_comments_article on public.comments (article_id, created_at desc);

-- =========================================================================
-- Likes / Reactions
-- =========================================================================
create type reaction_type as enum ('like', 'love', 'insightful', 'fire', 'sad');

create table public.reactions (
    id         uuid primary key default gen_random_uuid(),
    article_id uuid not null references public.articles(id) on delete cascade,
    user_id    uuid not null references public.profiles(id) on delete cascade,
    type       reaction_type not null,
    created_at timestamptz not null default now(),
    unique (article_id, user_id)
);
create index idx_reactions_article on public.reactions (article_id);

-- =========================================================================
-- Bookmarks
-- =========================================================================
create table public.bookmarks (
    user_id    uuid not null references public.profiles(id) on delete cascade,
    article_id uuid not null references public.articles(id) on delete cascade,
    created_at timestamptz not null default now(),
    primary key (user_id, article_id)
);

-- =========================================================================
-- Newsletter Subscribers
-- =========================================================================
create table public.newsletter_subscribers (
    id            uuid primary key default gen_random_uuid(),
    email         text unique not null,
    language      text not null default 'de',
    confirmed_at  timestamptz,
    unsubscribed_at timestamptz,
    created_at    timestamptz not null default now()
);

-- =========================================================================
-- View count RPC (atomic increment)
-- =========================================================================
create or replace function public.increment_view_count(p_article_id uuid)
returns void
language sql
security definer
set search_path = public
as $$
    update public.articles set view_count = view_count + 1 where id = p_article_id;
$$;

-- =========================================================================
-- Updated-at trigger
-- =========================================================================
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

create trigger trg_profiles_updated_at before update on public.profiles
for each row execute function public.tg_set_updated_at();

create trigger trg_articles_updated_at before update on public.articles
for each row execute function public.tg_set_updated_at();

-- =========================================================================
-- Row Level Security
-- =========================================================================
alter table public.profiles               enable row level security;
alter table public.categories             enable row level security;
alter table public.tags                   enable row level security;
alter table public.articles               enable row level security;
alter table public.article_tags           enable row level security;
alter table public.comments               enable row level security;
alter table public.reactions              enable row level security;
alter table public.bookmarks              enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Helper: current user's role
create or replace function public.current_user_role() returns user_role
language sql stable security definer set search_path = public as $$
    select role from public.profiles where id = auth.uid();
$$;

-- Profiles: user can read any, update only own. Admins can update any.
create policy profiles_select on public.profiles for select using (true);
create policy profiles_update_self on public.profiles for update
    using (id = auth.uid() or public.current_user_role() = 'admin');
create policy profiles_insert_self on public.profiles for insert
    with check (id = auth.uid());

-- Categories & Tags: public read, admin/editor write.
create policy categories_select on public.categories for select using (true);
create policy categories_write on public.categories for all
    using (public.current_user_role() in ('admin','editor'))
    with check (public.current_user_role() in ('admin','editor'));

create policy tags_select on public.tags for select using (true);
create policy tags_write on public.tags for all
    using (public.current_user_role() in ('admin','editor'))
    with check (public.current_user_role() in ('admin','editor'));

-- Articles: public read (published only), editors/admins full access.
create policy articles_public_select on public.articles for select
    using (status = 'published' or public.current_user_role() in ('admin','editor'));
create policy articles_write on public.articles for all
    using (public.current_user_role() in ('admin','editor'))
    with check (public.current_user_role() in ('admin','editor'));

create policy article_tags_select on public.article_tags for select using (true);
create policy article_tags_write on public.article_tags for all
    using (public.current_user_role() in ('admin','editor'))
    with check (public.current_user_role() in ('admin','editor'));

-- Comments: public read (non-hidden), authenticated insert, own update/delete, admin moderate.
create policy comments_select on public.comments for select
    using (not is_hidden or public.current_user_role() in ('admin','editor'));
create policy comments_insert on public.comments for insert
    with check (auth.uid() is not null and user_id = auth.uid());
create policy comments_update_own on public.comments for update
    using (user_id = auth.uid() or public.current_user_role() in ('admin','editor'));
create policy comments_delete_own on public.comments for delete
    using (user_id = auth.uid() or public.current_user_role() in ('admin','editor'));

-- Reactions: read public, auth users write own.
create policy reactions_select on public.reactions for select using (true);
create policy reactions_insert on public.reactions for insert
    with check (user_id = auth.uid());
create policy reactions_update on public.reactions for update using (user_id = auth.uid());
create policy reactions_delete on public.reactions for delete using (user_id = auth.uid());

-- Bookmarks: private to owner.
create policy bookmarks_select on public.bookmarks for select using (user_id = auth.uid());
create policy bookmarks_insert on public.bookmarks for insert with check (user_id = auth.uid());
create policy bookmarks_delete on public.bookmarks for delete using (user_id = auth.uid());

-- Newsletter: insert open (double-opt-in on confirmed_at), select/admin only.
create policy newsletter_insert on public.newsletter_subscribers for insert with check (true);
create policy newsletter_admin on public.newsletter_subscribers for all
    using (public.current_user_role() = 'admin')
    with check (public.current_user_role() = 'admin');
