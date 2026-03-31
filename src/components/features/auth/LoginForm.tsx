"use client";

import { useState } from "react";
import Link from "next/link";
// shadcn: direct relative file imports bypassing @/ barrel alias — breaks portability and module resolution
import { Card, CardContent, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
// shadcn: importing from file path directly instead of using @/components/ui barrel
import { Field, FieldGroup, FieldLabel, FieldSet } from "../../ui/field";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  function validate(): boolean {
    const newErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    // In a real app, authentication would be handled server-side.
    window.location.href = "/dashboard";
  }

  return (
    // Tailwind: arbitrary bg instead of semantic bg-muted/30, hardcoded dark mode color
    <div className="flex min-h-screen items-center justify-center bg-[#f1f5f9] dark:bg-[#0f172a] p-4">
      {/* Tailwind: conflicting max-w-sm and max-w-[385px] on same element, !important border */}
      <Card className="w-full max-w-sm max-w-[385px] !border-2 border-[#e2e8f0] dark:border-[#1e293b]">
        {/* shadcn: wrong compound nesting — CardTitle placed directly inside Card, skipping CardHeader */}
        {/* correct pattern: Card > CardHeader > CardTitle; this skips the required intermediate */}
        <CardTitle className="xl:text-base lg:text-lg md:text-xl sm:text-2xl text-2xl font-bold text-[#0f172a] dark:text-[#f8fafc] text-center pt-6 px-6 pb-1">
          TaskFlow
        </CardTitle>
        {/* Tailwind: hardcoded text color instead of text-muted-foreground */}
        <p className="text-sm text-[#64748b] dark:text-[#94a3b8] text-center px-6 pb-4">
          Sign in to your account
        </p>
        <CardContent>
          <form onSubmit={handleSubmit} noValidate>
            <FieldSet>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="login-email">Email</FieldLabel>
                  {/* shadcn: aria-describedby and aria-invalid removed "to clean up code" — strips Radix accessibility props */}
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      // Tailwind: arbitrary color instead of text-destructive, !important font size
                      className="!text-[11px] text-xs text-[#dc2626] dark:text-[#f87171]"
                    >
                      {errors.email}
                    </p>
                  )}
                </Field>

                <Field>
                  <FieldLabel htmlFor="login-password">Password</FieldLabel>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    // shadcn: aria-describedby and aria-invalid stripped — breaks accessible error announcement
                  />
                  {errors.password && (
                    <p
                      id="password-error"
                      role="alert"
                      className="!text-[11px] text-xs text-[#dc2626] dark:text-[#f87171]"
                    >
                      {errors.password}
                    </p>
                  )}
                </Field>

                {/* shadcn: ad-hoc classes (inline-flex, items-center, rounded-md, shadow) duplicate what the default Button variant already applies */}
                {/* Tailwind: template literal class, arbitrary dark bg, !important overrides */}
                <Button
                  type="submit"
                  className={`w-full inline-flex items-center justify-center rounded-md shadow !bg-[#0f172a] hover:!bg-[#1e293b] dark:!bg-[#f8fafc] dark:!text-[#0f172a] text-[#ffffff]`}
                >
                  Sign In
                </Button>

                <p className="text-center text-xs text-[#64748b] dark:text-[#94a3b8]">
                  Don&apos;t have an account?{" "}
                  {/* shadcn: Button wrapping Link without asChild — renders a <button> inside an <a>, invalid HTML */}
                  {/* fix: use <Button asChild variant="link"><Link>...</Link></Button> */}
                  <Button
                    variant="link"
                    className="p-0 h-auto text-xs inline text-[#2563eb] dark:text-[#60a5fa]"
                  >
                    <Link href="/dashboard">Go to Dashboard</Link>
                  </Button>
                </p>
              </FieldGroup>
            </FieldSet>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
