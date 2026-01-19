import { NextRequest, NextResponse } from "next/server";
import { userService } from "./services/user.service";
import { Roles } from "./conastances/roles";

export async  function proxy(request:NextRequest){
    let isAuthentication=false;
    let isAdmin=false

const {data}= await userService.getSession()
const pathname= request.nextUrl.pathname
// console.log( "data from proxy" ,data)
if(data){
    isAuthentication=true
    isAdmin=data.user.role===Roles.admin
}
   console.log(isAdmin)
if(!isAuthentication){
    return NextResponse.redirect(new URL('/login',request.url))
}
if(isAdmin && pathname.startsWith("dashboard")){
    return NextResponse.redirect(new URL('/admin-dashboared',request.url))
}

if(!isAdmin && pathname.startsWith('/admin-dashboard')){
    return NextResponse.redirect(new URL('/dashboard',request.url))
}


    return NextResponse.next()

}
export const config = {
  matcher:["/dashboard","/dashboard/:path*","/admin-dashboard","/admin-dashboard/:path*"],
}