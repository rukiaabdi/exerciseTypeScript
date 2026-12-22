"use strict";
var UserRole;
(function (UserRole) {
    UserRole["Superadmin"] = "superadmin";
    UserRole["Moderator"] = "moderator";
    UserRole["Viewer"] = "viewer";
})(UserRole || (UserRole = {}));
function canEdit(role) {
    if (role === UserRole.Viewer) {
        return false;
    }
    return true;
}
console.log(canEdit(UserRole.Superadmin));
console.log(canEdit(UserRole.Moderator));
console.log(canEdit(UserRole.Viewer));
//Type Assertion with as
const btn = document.querySelector("button");
btn.disabled = false;
