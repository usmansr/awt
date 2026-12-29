"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { categories, type Condition } from "@/lib/mock-data";

export function SellForm() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState<Condition>("GOOD");
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [description, setDescription] = useState("");
  const [sellerName, setSellerName] = useState("");
  const [campus, setCampus] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <p className="text-sm font-semibold text-primary">SELL ON CAMPUSMART</p>
        <CardTitle className="text-2xl">Create a listing</CardTitle>
        <p className="text-sm text-muted-foreground">
          Share the essentials so another student can find the right item.
        </p>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="title">Item name</Label>
            <Input id="title" value={title} onChange={(event) => { setTitle(event.target.value); setSubmitted(false); }} placeholder="e.g. Scientific calculator" required maxLength={80} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="price">Price (PKR)</Label>
              <Input id="price" type="number" min="1" step="1" value={price} onChange={(event) => { setPrice(event.target.value); setSubmitted(false); }} placeholder="2500" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <select id="category" value={categoryId} onChange={(event) => { setCategoryId(event.target.value); setSubmitted(false); }} className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </div>
          </div>
          <fieldset className="space-y-2">
            <legend className="text-sm font-medium">Condition</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {([
                ["NEW", "New"],
                ["LIKE_NEW", "Like new"],
                ["GOOD", "Good"],
                ["FAIR", "Fair"],
              ] as const).map(([value, label]) => (
                <label key={value} className={`flex min-h-10 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition focus-within:ring-2 focus-within:ring-ring ${condition === value ? "border-primary bg-primary/10 text-primary" : "border-input hover:bg-muted"}`}>
                  <input className="sr-only" type="radio" name="condition" value={value} checked={condition === value} onChange={() => { setCondition(value); setSubmitted(false); }} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" value={description} onChange={(event) => { setDescription(event.target.value); setSubmitted(false); }} placeholder="Describe the item's condition, what's included, and where to meet." required minLength={10} maxLength={500} rows={4} />
            <p className="text-xs text-muted-foreground">At least 10 characters; don&apos;t include private information.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="seller">Your name</Label>
              <Input id="seller" autoComplete="name" value={sellerName} onChange={(event) => { setSellerName(event.target.value); setSubmitted(false); }} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="campus">Campus</Label>
              <Input id="campus" value={campus} onChange={(event) => { setCampus(event.target.value); setSubmitted(false); }} placeholder="e.g. Main campus" required />
            </div>
          </div>
          <Button type="submit" size="lg" className="w-full">Preview listing</Button>
          {submitted && (
            <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
              Your listing details are ready, {sellerName}. This demo does not publish listings yet.
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
