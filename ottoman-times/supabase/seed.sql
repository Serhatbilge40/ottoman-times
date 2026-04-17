-- Ottoman Times — Seed Data
-- Run after 0001_initial.sql. Safe to re-run (uses on conflict do nothing).

-- =========================================================================
-- Categories
-- =========================================================================
insert into public.categories (slug, name_de, name_tr, name_en, description, color, sort_order) values
    ('politik',    'Politik',     'Siyaset',   'Politics',   'Aktuelles aus Politik und Gesellschaft',             '#008B8B', 1),
    ('wirtschaft', 'Wirtschaft',  'Ekonomi',   'Economy',    'Märkte, Handel und Wirtschaftspolitik',              '#2C5F2D', 2),
    ('kultur',     'Kultur',      'Kültür',    'Culture',    'Literatur, Musik, Architektur und mehr',             '#DAA520', 3),
    ('geschichte', 'Geschichte',  'Tarih',     'History',    'Osmanische Geschichte und deren Nachwirkungen',      '#8B0000', 4),
    ('meinung',    'Meinung',     'Görüş',     'Opinion',    'Kommentare und Essays',                              '#6B4C9A', 5),
    ('sport',      'Sport',       'Spor',      'Sports',     'Sport-Berichterstattung',                            '#E07020', 6),
    ('technologie','Technologie', 'Teknoloji', 'Technology', 'Digital, Wissenschaft und Innovation',               '#3A6EA5', 7),
    ('reise',      'Reise',       'Seyahat',   'Travel',     'Reiseberichte und historische Orte',                 '#C7A87C', 8)
on conflict (slug) do nothing;

-- =========================================================================
-- Sample Tags
-- =========================================================================
insert into public.tags (slug, name) values
    ('istanbul',       'Istanbul'),
    ('sueleyman',      'Süleyman der Prächtige'),
    ('architektur',    'Architektur'),
    ('diplomatie',     'Diplomatie'),
    ('seidenstrasse',  'Seidenstraße'),
    ('kalligraphie',   'Kalligraphie')
on conflict (slug) do nothing;

-- =========================================================================
-- Profiles / Authors
-- =========================================================================
-- NOTE: Profiles are normally created via the auth.users trigger after signup.
-- For seed purposes we insert placeholder rows that will be overwritten once
-- real users register with the same UUIDs.
insert into public.profiles (id, full_name, bio, avatar_url, role) values
    ('00000000-0000-0000-0000-000000000001', 'Dr. Mehmet Yilmaz',
     'Historiker mit Schwerpunkt auf dem Osmanischen Reich. Autor mehrerer Bücher über die Tanzimat-Reformen.',
     'https://i.pravatar.cc/200?img=11', 'editor'),
    ('00000000-0000-0000-0000-000000000002', 'Ayşe Demir',
     'Kultur-Journalistin. Berichtet seit 15 Jahren über türkisch-deutsche Kulturbeziehungen.',
     'https://i.pravatar.cc/200?img=5',  'editor'),
    ('00000000-0000-0000-0000-000000000003', 'Prof. Dr. Kemal Öztürk',
     'Professor für osmanische Geschichte an der Universität Istanbul.',
     'https://i.pravatar.cc/200?img=12', 'editor')
on conflict (id) do nothing;

-- =========================================================================
-- Articles
-- =========================================================================
with cat as (
    select id, slug from public.categories
), auth as (
    select id, full_name from public.profiles
)
insert into public.articles
    (slug, title, excerpt, content, featured_image_url, author_id, category_id, status, is_featured, is_breaking, published_at)
values
    ('tanzimat-reformen-1839',
     'Die Tanzimat-Reformen: Wie das Osmanische Reich sich 1839 neu erfand',
     'Ein tiefer Blick in die Reformperiode, die das Gesicht des Osmanischen Reiches für immer veränderte.',
     '<p>Im Jahr 1839 verkündete Sultan Abdülmecid I. das berühmte Edikt von Gülhane und läutete damit eine Ära tiefgreifender Reformen ein.</p>',
     'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1200&h=800&fit=crop',
     (select id from auth where full_name = 'Dr. Mehmet Yilmaz'),
     (select id from cat where slug = 'geschichte'),
     'published', true, false, now() - interval '2 days'),

    ('osmanische-architektur-istanbul',
     'Osmanische Architektur: Die verborgenen Schätze Istanbuls',
     'Eine Reise durch die meisterhaften Bauwerke von Mimar Sinan und seinen Zeitgenossen.',
     '<p>Die Silhouette Istanbuls ist ohne die Kuppeln und Minarette der großen osmanischen Moscheen undenkbar.</p>',
     'https://images.unsplash.com/photo-1589561454226-796a8aa89b05?w=1200&h=800&fit=crop',
     (select id from auth where full_name = 'Ayşe Demir'),
     (select id from cat where slug = 'kultur'),
     'published', true, false, now() - interval '5 days'),

    ('sueleyman-der-praechtige',
     'Süleyman der Prächtige — Der Sultan, der die Welt prägte',
     'Das goldene Zeitalter des Osmanischen Reiches unter Süleyman I.',
     '<p>Süleyman I., im Westen als der Prächtige und im Osten als der Gesetzgeber (Kanuni) bekannt, regierte von 1520 bis 1566.</p>',
     'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&h=800&fit=crop',
     (select id from auth where full_name = 'Prof. Dr. Kemal Öztürk'),
     (select id from cat where slug = 'geschichte'),
     'published', false, true, now() - interval '1 day')
on conflict (slug) do nothing;
