-- 댓글 스팸 방어: 링크 포함 댓글은 승인 대기(pending), 나머지는 기존처럼 바로 공개(approved).
-- Supabase 대시보드 SQL Editor에서 실행해야 적용됩니다.

create or replace function public.create_public_comment(
  target_post_id uuid,
  visitor_name text,
  comment_body text,
  secret boolean default false,
  secret_password text default null
)
returns table (
  id uuid,
  post_id uuid,
  parent_id uuid,
  author_name text,
  body text,
  is_admin_reply boolean,
  is_secret boolean,
  status text,
  created_at timestamptz
)
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  inserted_comment public.comments%rowtype;
begin
  if length(trim(coalesce(visitor_name, ''))) = 0 or length(trim(coalesce(comment_body, ''))) = 0 then
    raise exception '댓글 이름과 내용을 입력해 주세요.';
  end if;

  if coalesce(secret, false) and length(coalesce(secret_password, '')) < 4 then
    raise exception '비밀글 비밀번호는 4자 이상 입력해 주세요.';
  end if;

  insert into public.comments (
    post_id,
    author_name,
    body,
    is_admin_reply,
    is_deleted,
    is_secret,
    password_hash,
    status
  )
  values (
    target_post_id,
    trim(visitor_name),
    trim(comment_body),
    false,
    false,
    coalesce(secret, false),
    case when coalesce(secret, false) then crypt(secret_password, gen_salt('bf'::text)) else null end,
    case when comment_body ~* '(https?://|www\.)' then 'pending' else 'approved' end
  )
  returning * into inserted_comment;

  return query
  select
    inserted_comment.id,
    inserted_comment.post_id,
    inserted_comment.parent_id,
    inserted_comment.author_name,
    case when coalesce(inserted_comment.is_secret, false) then null else inserted_comment.body end,
    coalesce(inserted_comment.is_admin_reply, false),
    coalesce(inserted_comment.is_secret, false),
    inserted_comment.status::text,
    inserted_comment.created_at;
end;
$$;

create or replace function public.reveal_secret_comment(
