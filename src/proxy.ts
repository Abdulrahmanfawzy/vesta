import { withAuth } from "next-auth/middleware";

export default withAuth({ pages: { signIn: "/login" } });

export const config = {
  matcher: ["/overview/:path*", "/analysis/:path*", "/returns/:path*", "/settings/:path*"],
};