"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signupSchema, SignupValues } from "@/features/signup/schema";
import { setUser } from "@/lib/helpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export default function SignupForm({ defaulData }: { defaulData?: SignupValues }) {
  const router = useRouter();
  const { handleSubmit, register } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: defaulData,
  });

  const onSubmit = ({ name }: SignupValues) => {
    setUser(name);
    alert("Berhasil membuat user");
    router.replace("/notification");
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">Lets Chat!</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">Masukkan nama</DialogTitle>
            <DialogDescription>
              Supaya kita tahu siapa kamu selagi chatting, masukkan nama mu dulu ya!
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name">Nama</Label>
              <Input {...register("name")} />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
