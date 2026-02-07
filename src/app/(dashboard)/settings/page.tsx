"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, User, Lock } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [displayName, setDisplayName] = useState("");
  const [originalDisplayName, setOriginalDisplayName] = useState("");
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMessage, setProfileMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profile");
        if (res.ok) {
          const data = await res.json();
          setDisplayName(data?.displayName ?? "");
          setOriginalDisplayName(data?.displayName ?? "");
        }
      } catch {
        // ignore
      } finally {
        setProfileLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSaveProfile = async () => {
    setProfileSaving(true);
    setProfileMessage(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ displayName }),
      });
      if (res.ok) {
        setOriginalDisplayName(displayName);
        setProfileMessage({ type: "success", text: "プロフィールを更新しました" });
      } else {
        setProfileMessage({ type: "error", text: "更新に失敗しました" });
      }
    } catch {
      setProfileMessage({ type: "error", text: "更新に失敗しました" });
    } finally {
      setProfileSaving(false);
    }
  };

  const handleChangePassword = async () => {
    setPasswordMessage(null);

    if (newPassword.length < 6) {
      setPasswordMessage({ type: "error", text: "パスワードは6文字以上で入力してください" });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: "error", text: "パスワードが一致しません" });
      return;
    }

    setPasswordSaving(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        setPasswordMessage({ type: "error", text: error.message });
      } else {
        setNewPassword("");
        setConfirmPassword("");
        setPasswordMessage({ type: "success", text: "パスワードを変更しました" });
      }
    } catch {
      setPasswordMessage({ type: "error", text: "パスワードの変更に失敗しました" });
    } finally {
      setPasswordSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">設定</h1>
        <p className="text-muted-foreground">アカウントの設定を管理します</p>
      </div>

      {/* プロフィール */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            プロフィール
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="displayName">表示名</Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="表示名を入力"
              disabled={profileLoading}
            />
          </div>
          {profileMessage && (
            <p className={profileMessage.type === "success" ? "text-sm text-green-600" : "text-sm text-destructive"}>
              {profileMessage.text}
            </p>
          )}
          <Button
            onClick={handleSaveProfile}
            disabled={profileSaving || profileLoading || displayName === originalDisplayName}
          >
            {profileSaving ? "保存中..." : "保存"}
          </Button>
        </CardContent>
      </Card>

      <Separator />

      {/* パスワード変更 */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            パスワード変更
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newPassword">新しいパスワード</Label>
            <Input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="新しいパスワードを入力"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">パスワード確認</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="パスワードを再入力"
            />
          </div>
          {passwordMessage && (
            <p className={passwordMessage.type === "success" ? "text-sm text-green-600" : "text-sm text-destructive"}>
              {passwordMessage.text}
            </p>
          )}
          <Button
            onClick={handleChangePassword}
            disabled={passwordSaving || !newPassword || !confirmPassword}
          >
            {passwordSaving ? "変更中..." : "パスワードを変更"}
          </Button>
        </CardContent>
      </Card>

      <Separator />

      {/* テーマ切り替え */}
      <Card>
        <CardHeader>
          <CardTitle>テーマ</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              onClick={() => setTheme("light")}
              className="flex items-center gap-2"
            >
              <Sun className="h-4 w-4" />
              ライト
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              onClick={() => setTheme("dark")}
              className="flex items-center gap-2"
            >
              <Moon className="h-4 w-4" />
              ダーク
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
