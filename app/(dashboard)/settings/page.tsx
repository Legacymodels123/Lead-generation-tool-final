"use client";

import { Header } from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SettingsPage() {
  return (
    <>
      <Header
        title="Settings"
        description="Configure integrations and platform preferences"
      />
      <div className="p-8 max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Supabase</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Project URL</Label>
              <Input
                readOnly
                value={process.env.NEXT_PUBLIC_SUPABASE_URL ?? "Not configured"}
              />
            </div>
            <p className="text-xs text-muted">
              Configure NEXT_PUBLIC_SUPABASE_URL and keys in your .env.local file.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Search Provider</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Provider</Label>
              <Select defaultValue="brave">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="brave">Brave Search</SelectItem>
                  <SelectItem value="tavily">Tavily</SelectItem>
                  <SelectItem value="serpapi">SerpAPI</SelectItem>
                  <SelectItem value="mock">Mock (no API key)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>API Key</Label>
              <Input type="password" placeholder="Set SEARCH_API_KEY in .env.local" readOnly />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">AI Provider</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted">
              Set OPENAI_API_KEY or ANTHROPIC_API_KEY in your environment. Without a key, mock responses are used for research agents.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Crawler</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Firecrawl API Key (optional)</Label>
              <Input type="password" placeholder="Set FIRECRAWL_API_KEY in .env.local" readOnly />
            </div>
            <p className="text-xs text-muted">
              Without Firecrawl, a basic HTML fetcher is used for page content extraction.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">HubSpot</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted">
              Export HubSpot-ready CSV files from the Exports page. Direct HubSpot API integration can be added in a future release.
            </p>
            <Button variant="secondary" className="mt-4" asChild>
              <a href="/exports">Go to Exports</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
