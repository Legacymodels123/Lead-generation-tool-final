import type { Company } from "@/lib/types/database";
import { Card, CardContent } from "@/components/ui/card";
import { ConfidenceBadge, StatusBadge } from "@/components/shared/StatusBadge";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Building2, Globe, MapPin, Users } from "lucide-react";

interface CompanyCardProps {
  company: Company;
  onClick?: () => void;
}

export function CompanyCard({ company, onClick }: CompanyCardProps) {
  return (
    <Card
      className={onClick ? "cursor-pointer hover:shadow-elevated transition-shadow" : undefined}
      onClick={onClick}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{company.company_name}</h3>
              {company.domain && (
                <p className="text-sm text-muted flex items-center gap-1 mt-0.5">
                  <Globe className="h-3 w-3" />
                  {company.domain}
                </p>
              )}
            </div>
          </div>
          <ConfidenceBadge confidence={company.data_confidence} />
        </div>
        <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
          {(company.city || company.country) && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {[company.city, company.country].filter(Boolean).join(", ")}
            </span>
          )}
          {company.number_of_employees && (
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {formatNumber(company.number_of_employees)} employees
            </span>
          )}
          {company.annual_revenue && (
            <span>{formatCurrency(company.annual_revenue)}</span>
          )}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {company.sector && <StatusBadge status={company.sector} />}
          {company.research_status && <StatusBadge status={company.research_status} />}
        </div>
      </CardContent>
    </Card>
  );
}
