enum UserRole {
  Superadmin = "superadmin",
  Moderator = "moderator",
  Viewer = "viewer"
}

function canEdit(role: UserRole): boolean {
  if (role === UserRole.Viewer) {
    return false;
  }

  return true;
}

console.log(canEdit(UserRole.Superadmin));
console.log(canEdit(UserRole.Moderator));
console.log(canEdit(UserRole.Viewer));

//Type Assertion with as
const btn = document.querySelector("button") as HTMLButtonElement;

btn.disabled = true;