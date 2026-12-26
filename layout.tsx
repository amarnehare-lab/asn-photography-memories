import "./globals.css";
import {Nav} from "@/components/Nav";
export const metadata={title:"ASN Photography Memories | Wedding photographers in Nagpur"};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><Nav/>{children}</body></html>}
