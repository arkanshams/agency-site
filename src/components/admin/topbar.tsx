import { Avatar } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LogoutButton } from "./logout-button";

export function AdminTopbar({
  user,
}: {
  user: { name: string; email: string; role: string; avatar?: string | null };
}) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-card/80 px-5 backdrop-blur">
      <div className="text-sm text-muted-foreground">
        پنل مدیریت محتوا
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="flex items-center gap-2.5">
          <Avatar name={user.name} src={user.avatar} size={36} />
          <div className="hidden text-start sm:block">
            <div className="text-sm font-semibold leading-tight">{user.name}</div>
            <div className="text-xs text-muted-foreground">
              {user.role === "ADMIN" ? "مدیر" : "نویسنده"}
            </div>
          </div>
        </div>
        <LogoutButton />
      </div>
    </header>
  );
}
