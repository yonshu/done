import { Session } from "next-auth";
import { signOut } from "@/auth";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  session: Session;
}

const Header = ({ session }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <p className="text-sm text-gray-500">
          Welcome, {session.user?.name || session.user?.email}
        </p>
      </div>
      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/sign-in" });
        }}
      >
        <Button variant="outline">Logout</Button>
      </form>
    </header>
  );
};

export default Header; 