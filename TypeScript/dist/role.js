export function access(role) {
    if (role == "admin") {
        return "full access";
    }
}
console.log(access("admin"));
