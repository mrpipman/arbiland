import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from "@tanstack/react-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Copy, 
  ExternalLink, 
  Users, 
  Coins, 
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Search
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PartnerStats {
  id: string;
  partnerName: string;
  email: string;
  totalInvites: number;
  activeReferrals: number;
  erc20BonusEarned: number;
  mintTransactions: number;
  referralUrl: string;
  joinedDate: string;
  lastActivity: string;
  conversionRate: number;
  status: "active" | "inactive" | "suspended";
}

export default function PartnerStatsPage() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const { toast } = useToast();

  const { data: statsData, isLoading } = useQuery({
    queryKey: ['/api/partner-stats'],
    queryFn: async () => {
      const response = await fetch('/api/partner-stats');
      if (!response.ok) throw new Error('Failed to fetch partner stats');
      return response.json();
    },
  });

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copiato!",
        description: `${type} copiato negli appunti`,
      });
    } catch (error) {
      toast({
        title: "Errore",
        description: "Impossibile copiare negli appunti",
        variant: "destructive",
      });
    }
  };

  const columns: ColumnDef<PartnerStats>[] = [
    {
      accessorKey: "partnerName",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-auto p-0 font-semibold"
        >
          Partner
          {column.getIsSorted() === "asc" ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ChevronDown className="ml-2 h-4 w-4" />
          ) : null}
        </Button>
      ),
      cell: ({ row }) => {
        const partner = row.original;
        return (
          <div className="space-y-1">
            <div className="font-medium">{partner.partnerName}</div>
            <div className="text-sm text-muted-foreground">{partner.email}</div>
            <Badge 
              variant={partner.status === "active" ? "default" : 
                      partner.status === "inactive" ? "secondary" : "destructive"}
              className="text-xs"
            >
              {partner.status}
            </Badge>
          </div>
        );
      },
    },
    {
      accessorKey: "totalInvites",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-auto p-0 font-semibold"
        >
          <Users className="w-4 h-4 mr-2" />
          Inviti Totali
          {column.getIsSorted() === "asc" ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ChevronDown className="ml-2 h-4 w-4" />
          ) : null}
        </Button>
      ),
      cell: ({ row }) => {
        const partner = row.original;
        return (
          <div className="space-y-1">
            <div className="text-2xl font-bold">{partner.totalInvites.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">
              {partner.activeReferrals} attivi
            </div>
            <div className="text-xs text-green-600">
              {partner.conversionRate.toFixed(1)}% conversione
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "erc20BonusEarned",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-auto p-0 font-semibold"
        >
          <Coins className="w-4 h-4 mr-2" />
          Bonus ERC-20
          {column.getIsSorted() === "asc" ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ChevronDown className="ml-2 h-4 w-4" />
          ) : null}
        </Button>
      ),
      cell: ({ row }) => {
        const partner = row.original;
        return (
          <div className="space-y-1">
            <div className="text-2xl font-bold text-blue-600">
              {partner.erc20BonusEarned.toLocaleString()} ABT
            </div>
            <div className="text-sm text-muted-foreground">
              {partner.mintTransactions} transazioni mint
            </div>
            <div className="text-xs text-gray-500">
              ~€{(partner.erc20BonusEarned * 0.15).toFixed(2)}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "referralUrl",
      header: "Link Referral",
      cell: ({ row }) => {
        const partner = row.original;
        const shortUrl = partner.referralUrl.length > 40 
          ? `${partner.referralUrl.substring(0, 40)}...` 
          : partner.referralUrl;
        
        return (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-xs font-mono">
                {shortUrl}
              </code>
              <Button
                size="sm"
                variant="outline"
                onClick={() => copyToClipboard(partner.referralUrl, "Link referral")}
              >
                <Copy className="w-3 h-3" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => window.open(partner.referralUrl, '_blank')}
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "lastActivity",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="h-auto p-0 font-semibold"
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          Attività
          {column.getIsSorted() === "asc" ? (
            <ChevronUp className="ml-2 h-4 w-4" />
          ) : column.getIsSorted() === "desc" ? (
            <ChevronDown className="ml-2 h-4 w-4" />
          ) : null}
        </Button>
      ),
      cell: ({ row }) => {
        const partner = row.original;
        const joinedDate = new Date(partner.joinedDate).toLocaleDateString('it-IT');
        const lastActivity = new Date(partner.lastActivity).toLocaleDateString('it-IT');
        
        return (
          <div className="space-y-1">
            <div className="text-sm">
              <span className="font-medium">Ultimo:</span> {lastActivity}
            </div>
            <div className="text-xs text-muted-foreground">
              <span className="font-medium">Iscritto:</span> {joinedDate}
            </div>
          </div>
        );
      },
    },
  ];

  const table = useReactTable({
    data: statsData?.partners || [],
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
  });

  const totalStats = statsData?.summary || {
    totalPartners: 0,
    totalInvites: 0,
    totalErc20Bonus: 0,
    totalMintTransactions: 0,
    averageConversionRate: 0,
  };

  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Statistiche Partner</h1>
          <p className="text-muted-foreground">
            Monitoraggio performance referral e guadagni ERC-20
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Users className="w-4 h-4 mr-2" />
              Partner Attivi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalPartners}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" />
              Inviti Totali
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalInvites.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center">
              <Coins className="w-4 h-4 mr-2" />
              Bonus ERC-20
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {totalStats.totalErc20Bonus.toLocaleString()} ABT
            </div>
            <div className="text-xs text-muted-foreground">
              ~€{(totalStats.totalErc20Bonus * 0.15).toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Mint Transactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStats.totalMintTransactions}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Conversione Media
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {totalStats.averageConversionRate.toFixed(1)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Cerca partner..."
                  value={globalFilter ?? ""}
                  onChange={(event) => setGlobalFilter(String(event.target.value))}
                  className="pl-8"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id} className="font-semibold">
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                      className="hover:bg-muted/50"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id} className="py-4">
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      Nessun partner trovato.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between space-x-2 py-4">
            <div className="text-sm text-muted-foreground">
              Pagina {table.getState().pagination.pageIndex + 1} di{" "}
              {table.getPageCount()} ({table.getFilteredRowModel().rows.length} risultati)
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Precedente
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Successiva
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}