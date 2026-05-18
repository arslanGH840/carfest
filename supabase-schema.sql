-- Run this in your Supabase SQL Editor

create table admin (
  id serial primary key,
  username text unique not null,
  password text not null  -- bcrypt hashed
);

create table cars (
  id serial primary key,
  name text not null,
  model text,
  mileage text,
  engine text,
  transmission text,
  price numeric,
  image text
);

create table featured_cars (
  id serial primary key,
  name text not null,
  model text,
  mileage text,
  engine text,
  transmission text,
  price numeric,
  image text
);

create table orders (
  id serial primary key,
  name text,
  email text,
  phone_number text,
  vehicle_type text,
  model text,
  address text,
  bank text,
  account_number text,
  special_instructions text,
  created_at timestamptz default now()
);

create table contact (
  id serial primary key,
  name text,
  email text,
  ph_no text,
  reason text,
  complain text,
  created_at timestamptz default now()
);

create table review (
  id serial primary key,
  name text,
  email text,
  review text,
  created_at timestamptz default now()
);

create table marquee (
  id serial primary key,
  ticker text
);

-- Seed first admin (password: admin123 — change immediately after setup)
-- Generate a real hash via: node -e "const b=require('bcryptjs');console.log(b.hashSync('admin123',10))"
-- Then replace the hash below:
insert into admin (username, password) values ('admin', '$2a$10$placeholder_replace_with_real_hash');
