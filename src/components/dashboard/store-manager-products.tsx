"use client";

import {
  Eye,
  Loader2,
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
  ShoppingBag,
  Tags,
  Boxes,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import type { Product, UpdateProductInput } from "@/lib/manager/product-api";
import { deleteProduct, updateProduct } from "@/lib/manager/product-api";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface StoreManagerProductsProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const categories = [
  "Fruits",
  "Vegetables",
  "Meat & Poultry",
  "Fish & Seafood",
  "Dairy & Eggs",
  "Bakery",
  "Beverages",
  "Snacks & Confectionery",
  "Rice & Grains",
  "Cooking Essentials",
  "Frozen Foods",
  "Other",
];

const units = ["kg", "gram", "piece", "liter", "ml", "pack", "dozen", "box"];

const emptyForm: UpdateProductInput = {
  name: "",
  description: "",
  imageUrl: "",
  category: "",
  price: 0,
  unit: "kg",
  discount: 0,
  stock: 0,
};

function getFinalPrice(price: number, discount: number) {
  return Math.max(0, price - discount);
}

export default function StoreManagerProducts({
  products,
  setProducts,
}: StoreManagerProductsProps) {
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<UpdateProductInput>(emptyForm);
  const [updating, setUpdating] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const filteredProducts = products.filter((product) => {
    const query = search.trim().toLowerCase();

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  const availableProducts = products.filter(
    (product) => product.stock > 0,
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stock <= 0,
  ).length;

  const discountedProducts = products.filter(
    (product) => product.discount > 0,
  ).length;

  function openEditDialog(product: Product) {
    setEditingProduct(product);

    setFormData({
      name: product.name,
      description: product.description || "",
      imageUrl: product.imageUrl || "",
      category: product.category,
      price: product.price,
      unit: product.unit,
      discount: product.discount,
      stock: product.stock,
    });
  }

  function closeEditDialog() {
    if (updating) return;

    setEditingProduct(null);
    setFormData(emptyForm);
  }

  function handleFormChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        name === "price" || name === "discount" || name === "stock"
          ? value === ""
            ? 0
            : Number(value)
          : value,
    }));
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingProduct) return;

    if (!formData.name.trim()) {
      toast.error("Product name is required.");
      return;
    }

    if (!formData.category) {
      toast.error("Please select a product category.");
      return;
    }

    if (!formData.unit) {
      toast.error("Please select a product unit.");
      return;
    }

    if (!Number.isFinite(formData.price) || formData.price <= 0) {
      toast.error("Price must be greater than zero.");
      return;
    }

    if (!Number.isInteger(formData.stock) || formData.stock < 0) {
      toast.error("Stock must be a non-negative whole number.");
      return;
    }

    if (
      !Number.isFinite(formData.discount) ||
      formData.discount < 0 ||
      formData.discount > formData.price
    ) {
      toast.error("Discount must be between 0 and the product price.");
      return;
    }

    const payload: UpdateProductInput = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim(),
      category: formData.category,
      price: formData.price,
      unit: formData.unit,
      discount: formData.discount,
      stock: formData.stock,
    };

    try {
      setUpdating(true);

      const updatedProduct = await updateProduct(editingProduct._id, payload);

      setProducts((previous) =>
        previous.map((product) =>
          product._id === updatedProduct._id ? updatedProduct : product,
        ),
      );

      setEditingProduct(null);
      setFormData(emptyForm);
      toast.success("Product updated successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update product.",
      );
    } finally {
      setUpdating(false);
    }
  }

  async function handleDelete() {
    if (!deletingProduct) return;

    try {
      setDeleting(true);

      await deleteProduct(deletingProduct._id);

      setProducts((previous) =>
        previous.filter((product) => product._id !== deletingProduct._id),
      );

      setDeletingProduct(null);
      toast.success("Product deleted successfully.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete product.",
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <div className="space-y-6">
        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
              <ShoppingBag className="h-4 w-4" />
              <span>Store Management</span>
              <span>/</span>
              <span className="font-medium text-foreground">Products</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              My Products
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage your store inventory, pricing, and product availability.
            </p>
          </div>

          <Link
            href="/dashboard/manager/add-product"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 sm:w-auto">
            <Plus className="h-4 w-4" />
            Add Product
          </Link>
        </div>

        {/* Overview cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <OverviewCard
            title="Total Products"
            value={products.length}
            icon={<Package className="h-5 w-5" />}
            description="Products in your store"
            iconClass="bg-primary/10 text-primary"
          />

          <OverviewCard
            title="Available"
            value={availableProducts}
            icon={<ShoppingBag className="h-5 w-5" />}
            description="Products with stock"
            iconClass="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
          />

          <OverviewCard
            title="Out of Stock"
            value={outOfStockProducts}
            icon={<Boxes className="h-5 w-5" />}
            description="Products needing restock"
            iconClass="bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
          />

          <OverviewCard
            title="On Discount"
            value={discountedProducts}
            icon={<Tags className="h-5 w-5" />}
            description="Products with discounts"
            iconClass="bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400"
          />
        </div>

        {/* Products section */}
        <Card className="overflow-hidden border shadow-sm">
          <CardHeader className="bg-muted/20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <CardTitle className="text-lg">Product Inventory</CardTitle>
                <CardDescription className="mt-1">
                  View and manage all products listed in your store.
                </CardDescription>
              </div>

              <Badge variant="secondary" className="w-fit px-3 py-1">
                {products.length}{" "}
                {products.length === 1 ? "Product" : "Products"}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="space-y-5 p-4 sm:p-6">
            {/* Search */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by product name or category..."
                  className="h-11 bg-background pl-9 pr-10"
                />

                {search.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    title="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">
                  {filteredProducts.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-foreground">
                  {products.length}
                </span>{" "}
                products
              </p>
            </div>

            {/* Empty states */}
            {products.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/10 px-4 py-16 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Package className="h-8 w-8" />
                </div>

                <h3 className="text-lg font-semibold">No products yet</h3>

                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Your product inventory is empty. Add your first product to
                  start selling in GreenBasket.
                </p>

                <Link
                  href="/dashboard/manager/add-product"
                  className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90">
                  <Plus className="h-4 w-4" />
                  Add Your First Product
                </Link>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed px-4 py-14 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <Search className="h-6 w-6 text-muted-foreground" />
                </div>

                <h3 className="font-semibold">No matching products</h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  No products found for &quot;{search}&quot;.
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setSearch("")}>
                  <X className="mr-2 h-4 w-4" />
                  Clear Search
                </Button>
              </div>
            ) : (
              <>
                {/* Desktop table */}
                <div className="hidden overflow-x-auto md:block">
                  <table className="w-full min-w-[1050px] border-separate border-spacing-x-3 border-spacing-y-2 text-sm">
                    <thead>
                      <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        <th className="whitespace-nowrap rounded-lg bg-muted/50 px-4 py-4">
                          Product
                        </th>
                        <th className="whitespace-nowrap rounded-lg bg-muted/50 px-4 py-4">
                          Category
                        </th>
                        <th className="whitespace-nowrap rounded-lg bg-muted/50 px-4 py-4">
                          Original Price
                        </th>
                        <th className="whitespace-nowrap rounded-lg bg-muted/50 px-4 py-4">
                          Final Price (Discount) / Stock
                        </th>
                        <th className="whitespace-nowrap rounded-lg bg-muted/50 px-4 py-4">
                          Status
                        </th>
                        <th className="whitespace-nowrap rounded-lg bg-muted/50 px-4 py-4 text-right">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr
                          key={product._id}
                          className="transition-colors hover:bg-muted/20">
                          {/* Product */}
                          <td className="min-w-[150px] rounded-lg px-4 py-4 align-middle">
                            <div className="flex items-center gap-3">
                              <ProductImage
                                src={product.imageUrl}
                                alt={product.name}
                              />

                              <div className="min-w-0">
                                <p className="truncate font-semibold">
                                  {product.name}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                  Per {product.unit}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="whitespace-nowrap rounded-lg px-4 py-4 align-middle">
                            <Badge variant="outline" className="font-normal">
                              {product.category}
                            </Badge>
                          </td>

                          {/* Original price */}
                          <td className="whitespace-nowrap rounded-lg px-4 py-4 align-middle">
                            <div>
                              <p className="font-semibold text-muted-foreground line-through">
                                ৳{product.price.toFixed(2)}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                Per {product.unit}
                              </p>
                            </div>
                          </td>

                          {/* Final price, discount and stock */}
                          <td className="min-w-[230px] rounded-lg px-4 py-4 align-middle">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-green-700 dark:text-green-400">
                                  ৳
                                  {getFinalPrice(
                                    product.price,
                                    product.discount,
                                  ).toFixed(2)} 
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  / {product.unit}
                                </span>
                              </div>

                              <div className="flex flex-wrap items-center gap-2">
                                {product.discount > 0 ? (
                                  <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100 dark:bg-orange-950 dark:text-orange-400">
                                    -৳{product.discount.toFixed(2)}
                                  </Badge>
                                ) : (
                                  <span className="text-xs text-muted-foreground">
                                    No discount
                                  </span>
                                )}

                                <span className="text-xs text-muted-foreground">
                                  Stock:{" "}
                                  <span className="font-semibold text-foreground">
                                    {product.stock}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Status */}
                          <td className="whitespace-nowrap rounded-lg px-4 py-4 align-middle">
                            <StockBadge stock={product.stock} />
                          </td>

                          {/* Actions */}
                          <td className="rounded-lg px-2 py-4 text-right align-middle">
                            <div className="flex justify-end gap-1">
                              <Link
                                href={`/shop/${product._id}`}
                                title="View product"
                                aria-label="View product"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                                <Eye className="h-4 w-4" />
                              </Link>

                              <Button
                                size="icon"
                                variant="ghost"
                                title="Edit product"
                                onClick={() => openEditDialog(product)}>
                                <Pencil className="h-4 w-4" />
                              </Button>

                              <Button
                                size="icon"
                                variant="ghost"
                                title="Delete product"
                                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                onClick={() => setDeletingProduct(product)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile cards */}
                <div className="grid gap-4 md:hidden">
                  {filteredProducts.map((product) => (
                    <div
                      key={product._id}
                      className="overflow-hidden rounded-xl border bg-card shadow-sm">
                      <div className="flex gap-3 p-4">
                        <ProductImage
                          src={product.imageUrl}
                          alt={product.name}
                          size="large"
                        />

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate font-semibold">
                            {product.name}
                          </h3>

                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {product.category}
                            </Badge>
                            <StockBadge stock={product.stock} />
                          </div>

                          <p className="mt-2 text-xs text-muted-foreground">
                            Stock: {product.stock} {product.unit}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 bg-muted/10 p-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            Original Price
                          </span>
                          <span className="text-sm font-semibold text-muted-foreground line-through">
                            ৳{product.price.toFixed(2)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            Discount
                          </span>
                          <span className="text-sm font-semibold text-orange-600">
                            -৳{product.discount.toFixed(2)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold">
                            Final Price
                          </span>
                          <span className="text-base font-extrabold text-green-700 dark:text-green-400">
                            ৳
                            {getFinalPrice(
                              product.price,
                              product.discount,
                            ).toFixed(2)}
                            <span className="ml-1 text-xs font-normal">
                              / {product.unit}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between px-3 py-2">
                        <span className="text-xs text-muted-foreground">
                          Product actions
                        </span>

                        <div className="flex gap-1">
                          <Link
                            href={`/shop/${product._id}`}
                            title="View product"
                            aria-label="View product"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                            <Eye className="h-4 w-4" />
                          </Link>

                          <Button
                            size="icon"
                            variant="ghost"
                            title="Edit product"
                            onClick={() => openEditDialog(product)}>
                            <Pencil className="h-4 w-4" />
                          </Button>

                          <Button
                            size="icon"
                            variant="ghost"
                            title="Delete product"
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => setDeletingProduct(product)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Edit product dialog */}
      <Dialog
        open={!!editingProduct}
        onOpenChange={(open) => {
          if (!open) closeEditDialog();
        }}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>
              Update your product details, pricing, and stock information.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleUpdate} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="product-name">Product name *</Label>
              <Input
                id="product-name"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-image">Image URL</Label>
              <Input
                id="product-image"
                name="imageUrl"
                type="url"
                value={formData.imageUrl}
                onChange={handleFormChange}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData((previous) => ({
                      ...previous,
                      category: value ?? previous.category,
                    }))
                  }>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>

                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Unit *</Label>
                <Select
                  value={formData.unit}
                  onValueChange={(value) =>
                    setFormData((previous) => ({
                      ...previous,
                      unit: value ?? previous.unit,
                    }))
                  }>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>

                  <SelectContent>
                    {units.map((unit) => (
                      <SelectItem key={unit} value={unit}>
                        {unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="product-description">Description</Label>
              <Textarea
                id="product-description"
                name="description"
                value={formData.description}
                onChange={handleFormChange}
                placeholder="Enter product description"
                rows={3}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="product-price">Price (৳) *</Label>
                <Input
                  id="product-price"
                  name="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={formData.price}
                  onChange={handleFormChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product-discount">Discount Amount (৳)</Label>
                <Input
                  id="product-discount"
                  name="discount"
                  type="number"
                  min="0"
                  max={formData.price}
                  step="0.01"
                  value={formData.discount}
                  onChange={handleFormChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="product-stock">Stock *</Label>
                <Input
                  id="product-stock"
                  name="stock"
                  type="number"
                  min="0"
                  step="1"
                  value={formData.stock}
                  onChange={handleFormChange}
                  required
                />
              </div>
            </div>

            {/* Live price preview */}
            <div className="space-y-3 rounded-xl border p-4">
              <div>
                <p className="font-semibold">Price Summary</p>
                <p className="text-xs text-muted-foreground">
                  Automatically calculated from your price and discount.
                </p>
              </div>

              <PricingDisplay
                product={{
                  price: formData.price,
                  discount: formData.discount,
                  unit: formData.unit,
                }}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={closeEditDialog}
                disabled={updating}>
                Cancel
              </Button>

              <Button type="submit" disabled={updating}>
                {updating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deletingProduct}
        onOpenChange={(open) => {
          if (!open && !deleting) setDeletingProduct(null);
        }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Product?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <strong>{deletingProduct?.name}</strong>? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>

            <AlertDialogAction
              disabled={deleting}
              onClick={(event) => {
                event.preventDefault();
                void handleDelete();
              }}
              className="bg-destructive text-white hover:bg-destructive/90">
              {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

function OverviewCard({
  title,
  value,
  icon,
  description,
  iconClass,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  description: string;
  iconClass: string;
}) {
  return (
    <Card className="shadow-sm transition-shadow hover:shadow-md">
      <CardContent className="flex items-center justify-between p-4">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}>
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}

function PricingDisplay({
  product,
}: {
  product: Pick<Product, "price" | "discount" | "unit">;
}) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-lg border bg-background">
      <div className="flex flex-col justify-center gap-2 p-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
            Original Price
          </p>
          <p className="mt-1 text-sm font-semibold text-muted-foreground line-through">
            ৳{product.price.toFixed(2)}
          </p>
        </div>

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-orange-600">
            Discount
          </p>
          <p className="mt-1 text-sm font-bold text-orange-600">
            -৳{product.discount.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="flex flex-col justify-center border-l bg-green-50/70 p-3 dark:bg-green-950/20">
        <p className="text-[10px] font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">
          Final Price
        </p>
        <p className="mt-1 text-lg font-extrabold text-green-700 dark:text-green-400">
          ৳{getFinalPrice(product.price, product.discount).toFixed(2)}
        </p>
        <p className="mt-1 text-[10px] text-green-700/70 dark:text-green-400/70">
          Per {product.unit}
        </p>
      </div>
    </div>
  );
}

function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) {
    return <Badge variant="destructive">Out of stock</Badge>;
  }

  if (stock <= 10) {
    return (
      <Badge
        variant="secondary"
        className="border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-900 dark:bg-orange-950 dark:text-orange-400">
        Low stock
      </Badge>
    );
  }

  return (
    <Badge
      variant="secondary"
      className="border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-400">
      In stock
    </Badge>
  );
}

function ProductImage({
  src,
  alt,
  size = "small",
}: {
  src?: string;
  alt: string;
  size?: "small" | "large";
}) {
  const [imageError, setImageError] = useState(false);
  const dimensions = size === "large" ? 88 : 52;

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-xl border bg-muted"
      style={{
        width: dimensions,
        height: dimensions,
      }}>
      {src && !imageError ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${dimensions}px`}
          className="object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <Package className="h-6 w-6 text-muted-foreground" />
        </div>
      )}
    </div>
  );
}
