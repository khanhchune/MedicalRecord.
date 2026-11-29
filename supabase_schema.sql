-- Chạy toàn bộ script này trong Supabase Dashboard -> SQL Editor

create table if not exists user_folders (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  color text default '#64748b',
  sort_order int default 0,
  updated_at timestamptz default now()
);

create table if not exists medical_records (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  patient_name text not null default '',
  specialty text not null default 'Nội khoa',
  template_subtype text not null default 'NOI',
  status text not null default 'Đang hỏi bệnh',
  folder_id text references user_folders(id) on delete set null,
  sub_specialty_tags text[] default '{}',
  hospital_name text default '',
  pinned boolean default false,
  deleted_at timestamptz,
  content_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists paraclinical_items (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  record_id text not null references medical_records(id) on delete cascade,
  clinical_group text not null default 'DIAGNOSTIC',
  modality text not null default 'IMAGING',
  title text not null default '',
  performed_at_text text default '',
  conclusion text not null default '',
  lab_table_json jsonb default '[]'::jsonb,
  image_paths text[] default '{}',
  sort_order int default 0,
  updated_at timestamptz default now()
);

create table if not exists clinical_notes (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default '',
  tag text default '',
  content text not null default '',
  updated_at timestamptz default now()
);

-- Bật bảo mật theo từng tài khoản (Row Level Security)
alter table user_folders enable row level security;
alter table medical_records enable row level security;
alter table paraclinical_items enable row level security;
alter table clinical_notes enable row level security;

create policy "owner_folders" on user_folders for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "owner_records" on medical_records for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "owner_cls" on paraclinical_items for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "owner_notes" on clinical_notes for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Tạo bucket riêng tư "cls-images" cho ảnh cận lâm sàng
insert into storage.buckets (id, name, public) values ('cls-images', 'cls-images', false)
on conflict (id) do nothing;

create policy "owner_cls_images" on storage.objects for all
using (bucket_id = 'cls-images' and auth.uid()::text = (storage.foldername(name))[1])
with check (bucket_id = 'cls-images' and auth.uid()::text = (storage.foldername(name))[1]);
