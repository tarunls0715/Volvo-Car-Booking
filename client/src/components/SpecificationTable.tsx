import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Car } from "@shared/schema";
import { Gauge, Shield, Smartphone, Ruler } from "lucide-react";

interface SpecificationTableProps {
  specifications: Car["specifications"];
}

export default function SpecificationTable({ specifications }: SpecificationTableProps) {
  const categories = [
    { key: "performance" as const, label: "Performance", icon: Gauge },
    { key: "safety" as const, label: "Safety", icon: Shield },
    { key: "technology" as const, label: "Technology", icon: Smartphone },
    { key: "dimensions" as const, label: "Dimensions", icon: Ruler },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-2xl">Technical Specifications</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="performance" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-6">
            {categories.map(({ key, label, icon: Icon }) => (
              <TabsTrigger key={key} value={key} className="flex items-center gap-2" data-testid={`tab-${key}`}>
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          {categories.map(({ key }) => (
            <TabsContent key={key} value={key}>
              <div className="grid gap-3">
                {specifications[key].map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-3 px-4 rounded-md bg-accent/50"
                    data-testid={`spec-${key}-${index}`}
                  >
                    <span className="text-sm font-medium text-muted-foreground">{spec.label}</span>
                    <span className="text-sm font-semibold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
