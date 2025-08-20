import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics Dashboard</h1>
        <p className="text-lg text-muted-foreground mt-2">
          View performance metrics, impressions, clicks, and CTR analytics.
        </p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <Button variant="outline">Last 7 days</Button>
          <Button variant="outline">Last 30 days</Button>
          <Button variant="outline">Custom Range</Button>
        </div>
        <Button>Export Report</Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Impressions", value: "2.4M", change: "+12.5%" },
          { label: "Total Clicks", value: "48.2K", change: "+8.3%" },
          { label: "Average CTR", value: "2.01%", change: "+0.15%" },
          { label: "Total Spend", value: "$12,450", change: "-3.2%" }
        ].map((metric, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                </div>
                <div className={`text-sm font-medium ${metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Impressions Over Time</CardTitle>
            <CardDescription>Daily impression trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Chart placeholder - Recharts integration coming soon</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Click-Through Rate</CardTitle>
            <CardDescription>CTR performance by segment</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Chart placeholder - Recharts integration coming soon</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance by Template */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Templates</CardTitle>
          <CardDescription>Templates ranked by CTR</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: "Holiday Banner 2024", ctr: "3.45%", impressions: "450K", clicks: "15.5K" },
              { name: "Summer Sale Promo", ctr: "2.98%", impressions: "380K", clicks: "11.3K" },
              { name: "Product Showcase", ctr: "2.76%", impressions: "520K", clicks: "14.4K" }
            ].map((template, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-8 bg-background rounded"></div>
                  <div>
                    <p className="font-medium">{template.name}</p>
                    <p className="text-sm text-muted-foreground">{template.impressions} impressions</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm">
                  <div>
                    <p className="font-medium">{template.ctr}</p>
                    <p className="text-muted-foreground">CTR</p>
                  </div>
                  <div>
                    <p className="font-medium">{template.clicks}</p>
                    <p className="text-muted-foreground">Clicks</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
