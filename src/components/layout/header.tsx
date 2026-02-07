import Link from "next/link";
import { Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { UserMenu } from "@/components/layout/user-menu";

interface HeaderProps {
  user: { email: string } | null;
}

export function Header({ user }: HeaderProps) {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <Brain className="h-6 w-6 text-indigo-600" />
          <span>AI Skill Check</span>
        </Link>

        <nav className="flex items-center gap-4">
          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost">ダッシュボード</Button>
              </Link>
              <UserMenu user={user} />
            </>
          ) : (
            <Link href="/login">
              <Button className="bg-indigo-600 hover:bg-indigo-700">
                ログイン
              </Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
