import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function RulesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Rule Builder</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Create and edit automation rules with YAML validation.
        </p>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <Button>Create New Rule</Button>
          <Button variant="outline">Import Rule</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Active Rules</CardTitle>
            <CardDescription>Currently running automation rules</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Auto-optimize CTR", status: "active", trigger: "Daily at 6 AM" },
                { name: "Budget adjustment", status: "active", trigger: "Weekly on Monday" },
                { name: "Creative rotation", status: "paused", trigger: "Every 3 hours" }
              ].map((rule, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{rule.name}</p>
                    <p className="text-sm text-muted-foreground">{rule.trigger}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${rule.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                    <span className="text-sm capitalize">{rule.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Rule Editor</CardTitle>
            <CardDescription>Edit YAML rules with validation and autocomplete</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted p-4 rounded-lg">
              <pre className="text-sm">
{`# Example automation rule
name: "CTR Optimization"
trigger:
  schedule: "daily"
  time: "06:00"
conditions:
  - metric: "ctr"
    operator: "<"
    value: 0.02
actions:
  - type: "pause_ad"
    target: "low_performing"`}
              </pre>
            </div>
            <div className="flex space-x-2 mt-4">
              <Button size="sm">Validate</Button>
              <Button size="sm" variant="outline">Test Run</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
