export const OWNER_ADMIN_EMAIL = "akskzk7@gmail.com";

export type AdminRole = "super_admin" | "admin" | "editor";

export type AdminUser = {
  id: string;
  email: string;
  role: AdminRole;
  createdAt: string;
};

export const adminRoleLabels: Record<AdminRole, string> = {
  super_admin: "최고 관리자",
  admin: "관리자",
  editor: "에디터",
};

export function canDeletePosts(role: AdminRole) {
  return role === "super_admin" || role === "admin";
}

export function canManageAdmins(role: AdminRole) {
  return role === "super_admin";
}

export function canManageNavigation(role: AdminRole) {
  return role === "super_admin" || role === "admin";
}

export function canDeleteComments(role: AdminRole) {
  return role === "super_admin" || role === "admin";
}

export function canManageTags(role: AdminRole) {
  return role === "super_admin" || role === "admin";
}

export function canManageSpellCheckRules(role: AdminRole) {
  return role === "super_admin" || role === "admin";
}

export function canManageAppearance(role: AdminRole) {
  return role === "super_admin" || role === "admin";
}

export function canViewVisitorStats(role: AdminRole) {
  return role === "super_admin" || role === "admin";
}

export function isOwnerAdmin(email: string) {
  return email.trim().toLowerCase() === OWNER_ADMIN_EMAIL;
}

// 에디터 모드(글 작성·수정)는 현재 최고 관리자만 사용한다.
export function canUseEditorMode(role: AdminRole) {
  return role === "super_admin";
}
