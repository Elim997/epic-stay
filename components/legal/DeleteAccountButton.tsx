"use client";

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

const DeleteAccountButton = () => {
  const { isLoaded, userId } = useAuth();
  const { toast } = useToast();
  const [confirmText, setConfirmText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!isLoaded) return null;

  if (!userId) {
    return (
      <p>
        Please{" "}
        <Link className="underline" href="/sign-in">
          sign in
        </Link>{" "}
        to delete your account and data.
      </p>
    );
  }

  const handleDelete = async () => {
    setIsLoading(true);
    try {
      await axios.delete("/api/account");
      // The account no longer exists, so clear local state and leave.
      localStorage.removeItem("BookRoom");
      window.location.href = "/";
    } catch (error: any) {
      setIsLoading(false);
      toast({
        variant: "destructive",
        description:
          error?.response?.data?.error ??
          "Could not delete your account. Please try again or contact us.",
      });
    }
  };

  return (
    <div className="flex flex-col gap-3 max-w-md">
      <Label htmlFor="confirm-delete">
        Type DELETE to confirm. This cannot be undone.
      </Label>
      <Input
        id="confirm-delete"
        value={confirmText}
        onChange={(e) => setConfirmText(e.target.value)}
        autoComplete="off"
      />
      <Button
        variant="destructive"
        disabled={confirmText !== "DELETE" || isLoading}
        onClick={handleDelete}
        type="button"
      >
        {isLoading ? "Deleting..." : "Delete my account and data"}
      </Button>
    </div>
  );
};

export default DeleteAccountButton;
