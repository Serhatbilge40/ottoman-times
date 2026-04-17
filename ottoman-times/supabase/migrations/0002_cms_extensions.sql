-- Ottoman Times — Schema extensions for full CMS
-- Adds: revisions, media library, site settings, FTS, scheduling, premium flag,
--       newsletter queue, user follows, view events for analytics.

-- =========================================================================
-- Additions to articles
-- =========================================================================
alter table public.articles
    add column if not exists scheduled_for   timestamptz,
    add column if not exists is_premium      boolean not null default false,
    add column if not exists meta_title      text,
    add column if not exists meta_description text,
    add column if not exists canonical_url   text,
    add column if not exists reading_minutes int,
    add column if not exists language        text not null default 'de',
    add column if not exists search_tsv      tsvector;

create index if not exists idx_articles_scheduled on public.articles (scheduled_for)
    where status = 'draft' and scheduled_for is not null;
create index if not exists idx_articles_search_tsv on public.articles using gin (search_tsv);
create index if not exists idx_articles_language on public.articles (language);

create or replace function public.tg_articles_tsv()
returns trigger language plpgsql as $$
begin
    new.search_tsv :=
        setweight(to_tsvector('simple', coalesce(new.title, '')), 'A') ||
        setweight(to_tsvector('simple', coalesce(new.title_tr, '')), 'A') ||
        setweight(to_tsvector('simple', coalesce(new.title_en, '')), 'A') ||
        setweight(to_tsvector('simple', coalesce(new.excerpt, '')), 'B') ||
        setweight(to_tsvector('simple', coalesce(new.content, '')), 'C');
    return new;
end;
$$;

drop trigger if exists trg_articles_tsv on public.articles;
create trigger trg_articles_tsv before insert or update on public.articles
    for each row execute function public.tg_articles_tsv();

-- =========================================================================
-- Article Revisions
-- =========================================================================
create table if not exists public.article_revisions (
    id            uuid primary key default gen_random_uuid(),
    article_id    uuid not null references public.articles(id) on delete cascade,
    editor_id     uuid references public.profiles(id) on delete set null,
    title         text not null,
    excerpt       text,
    content       text,
    snapshot      jsonb not null,            -- complete article snapshot for rollback
    change_note   text,
    created_at    timestamptz not null default now()
);
create index if not exists idx_revisions_article on public.article_revisions (article_id, created_at desc);

alter table public.article_revisions enable row level security;
create policy revisions_editor_read on public.article_revisions for select
    using (public.current_user_role() in ('admin','editor'));
create policy revisions_editor_write on public.article_revisions for insert
    with check (public.current_user_role() in ('admin','editor'));

-- =========================================================================
-- Media Library
-- =========================================================================
create table if not exists public.media_assets (
    id            uuid primary key default gen_random_uuid(),
    uploader_id   uuid references public.profiles(id) on delete set null,
    storage_path  text not null,
    public_url    text not null,
    filename      text not null,
    mime_type     text not null,
    size_bytes    bigint not null default 0,
    width         int,
    height        int,
    alt_text      text,
    caption       text,
    created_at    timestamptz not null default now()
);
create index if not exists idx_media_created on public.media_assets (created_at desc);

alter table public.media_assets enable row level security;
create policy media_select on public.media_assets for select using (true);
create policy media_editor_write on public.media_assets for all
    using (public.current_user_role() in ('admin','editor'))
    with check (public.current_user_role() in ('admin','editor'));

-- =========================================================================
-- Site Settings (single-row table for global config)
-- =========================================================================
create table if not exists public.site_settings (
    id                  int primary key default 1 check (id = 1),
    site_name           text not null default 'Ottoman Times',
    tagline_de          text,
    tagline_tr          text,
    tagline_en          text,
    breaking_enabled    boolean not null default false,
    breaking_text_de    text,
    breaking_text_tr    text,
    breaking_text_en    text,
    breaking_link       text,
    default_locale      text not null default 'de',
    maintenance_mode    boolean not null default false,
    updated_at          timestamptz not null default now()
);
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

alter table public.site_settings enable row level security;
create policy settings_select on public.site_settings for select using (true);
create policy settings_admin on public.site_settings for update
    using (public.current_user_role() = 'admin')
    with check (public.current_user_role() = 'admin');

-- =========================================================================
-- Newsletter Send Queue (for admin-triggered batches)
-- =========================================================================
create type newsletter_status as enum ('pending', 'sending', 'sent', 'failed');

create table if not exists public.newsletter_campaigns (
    id            uuid primary key default gen_random_uuid(),
    subject       text not null,
    body_html     text not null,
    language      text not null default 'de',
    status        newsletter_status not null default 'pending',
    recipient_count int not null default 0,
    scheduled_for timestamptz,
    sent_at       timestamptz,
    created_by    uuid references public.profiles(id) on delete set null,
    created_at    timestamptz not null default now()
);

alter table public.newsletter_campaigns enable row level security;
create policy campaigns_admin on public.newsletter_campaigns for all
    using (public.current_user_role() in ('admin','editor'))
    with check (public.current_user_role() in ('admin','editor'));

-- =========================================================================
-- Reader Account extras: follows + preferences
-- =========================================================================
create table if not exists public.author_follows (
    follower_id uuid not null references public.profiles(id) on delete cascade,
    author_id   uuid not null references public.profiles(id) on delete cascade,
    created_at  timestamptz not null default now(),
    primary key (follower_id, author_id)
);

alter table public.author_follows enable row level security;
create policy follows_select_self on public.author_follows for select using (follower_id = auth.uid());
create policy follows_insert_self on public.author_follows for insert with check (follower_id = auth.uid());
create policy follows_delete_self on public.author_follows for delete using (follower_id = auth.uid());

-- =========================================================================
-- View Events (for analytics)
-- =========================================================================
create table if not exists public.article_view_events (
    id          uuid primary key default gen_random_uuid(),
    article_id  uuid not null references public.articles(id) on delete cascade,
    user_id     uuid references public.profiles(id) on delete set null,
    session_id  text,
    referrer    text,
    created_at  timestamptz not null default now()
);
create index if not exists idx_view_events_article on public.article_view_events (article_id, created_at desc);
create index if not exists idx_view_events_created on public.article_view_events (created_at desc);

alter table public.article_view_events enable row level security;
create policy view_events_insert on public.article_view_events for insert with check (true);
create policy view_events_admin_read on public.article_view_events for select
    using (public.current_user_role() in ('admin','editor'));

-- =========================================================================
-- Helper views for analytics
-- =========================================================================
create or replace view public.v_top_articles_30d as
select
    a.id,
    a.slug,
    a.title,
    a.view_count,
    count(e.id) filter (where e.created_at > now() - interval '30 days') as views_30d
from public.articles a
left join public.article_view_events e on e.article_id = a.id
where a.status = 'published'
group by a.id
order by views_30d desc, a.view_count desc;

-- =========================================================================
-- Publish-scheduled job (call from a cron/edge function)
-- =========================================================================
create or replace function public.publish_scheduled_articles()
returns int language plpgsql security definer set search_path = public as $$
declare
    updated_count int;
begin
    update public.articles
       set status = 'published', published_at = coalesce(published_at, now()), scheduled_for = null
     where status = 'draft' and scheduled_for is not null and scheduled_for <= now();
    get diagnostics updated_count = row_count;
    return updated_count;
end;
$$;
