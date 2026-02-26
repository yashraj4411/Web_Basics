export type Role = "admin" | "read_write" | "modifier";

export function access(role:Role){
    if(role=="admin"){
        return "full access";
    }
}

console.log(access("admin"));

