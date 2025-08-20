import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Template Manager</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Upload, version, and preview your ad templates.
        </p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <Button>Upload New Template</Button>
          <Button variant="outline">Import from Library</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Templates</CardTitle>
          <CardDescription>Your latest uploaded and modified templates</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="aspect-video bg-muted rounded mb-3"></div>
                  <h3 className="font-semibold">Template {i}</h3>
                  <p className="text-sm text-muted-foreground">PNG • 1920x1080</p>
                  <p className="text-xs text-muted-foreground mt-1">Updated 2 hours ago</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
