import {login,logout} from "../actions";
export default async function Login({searchParams}:{searchParams:Promise<{error?:string}>}){
 const {error}=await searchParams; const field="w-full border-b border-black/30 bg-transparent py-3";
 return <main className="flex min-h-screen items-center justify-center bg-[#eee9e4] p-5"><div className="w-full max-w-sm bg-[#fbfaf8] p-8">
  <h1 className="serif mb-8 text-center text-3xl">ASN Photography Memories</h1>
  <form action={login} className="space-y-5"><input className={field} name="email" type="email" placeholder="Email" required/><input className={field} name="password" type="password" placeholder="Password" required/><button className="w-full bg-[#1d1715] py-3 text-white">Log in</button></form>
  {error&&<p role="alert" className="mt-4 text-red-800">{error==="access"?"This account has no dashboard access yet.":"Email or password is incorrect."}</p>}
  {error==="access"&&<form action={logout}><button className="underline">Log out</button></form>}</div></main>}
