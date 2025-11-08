"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ProfilePage() {
  const [user, setUser] = useState({
    name: "James",
    email: "james@example.com",
    avatar: "/avatars/avatar.png",
  });

  const [isEditing, setIsEditing] = useState(false);

  function handleSave() {
    setIsEditing(false);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Profile</h1>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
        ) : (
          <Button onClick={handleSave}>Save Changes</Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>Manage your personal information</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-6">
          <div className="flex flex-col items-center sm:w-1/4">
            <Image
              src={user.avatar}
              alt="User Avatar"
              width={100}
              height={100}
              className="rounded-full border"
            />
          </div>

          <div className="flex-1 grid gap-4">
            <div className="grid gap-2">
              <Label>Name</Label>
              <Input
                disabled={!isEditing}
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
              />
            </div>

            <div className="grid gap-2">
              <Label>Email</Label>
              <Input
                disabled={!isEditing}
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
