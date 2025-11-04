import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-gray-200 overflow-hidden h-full flex flex-col">
      <CardHeader className="p-0">
        <div className="overflow-hidden">
          <img src={product.image} alt="" className="w-full aspect-video object-cover" />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <div className="flex items-start justify-between mb-3">
          <CardTitle className="text-lg">{product.name}</CardTitle>
          {product.grade && (
            <Badge variant="outline" className="shrink-0 ml-2">
              {product.grade}
            </Badge>
          )}
        </div>
        <Badge className="mb-3">{product.category}</Badge>
        <p className="text-gray-600 text-sm line-clamp-2">
          {product.description}
        </p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button 
          variant="ghost" 
          className="group/btn w-full justify-between text-primary hover:text-primary"
        >
          View Details
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </CardFooter>
    </Card>
  );
}