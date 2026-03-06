import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Building2,
  Check,
  ImageIcon,
  KeyRound,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { Unit } from "../backend.d";
import {
  useAddUnit,
  useDeleteUnit,
  useGetUnits,
  useUpdateUnit,
} from "../hooks/useQueries";
import {
  getHeroImage,
  getPricePerMonth,
  setHeroImage,
  setPricePerMonth,
} from "../utils/localSettings";

const ADMIN_PASSWORD = "2580";

interface UnitFormData {
  buildingAddress: string;
  unitNumber: string;
  bedrooms: string;
  bathrooms: string;
  pricePerMonth: string;
  description: string;
  images: string;
  isAvailable: boolean;
}

const emptyForm = (): UnitFormData => ({
  buildingAddress: "",
  unitNumber: "",
  bedrooms: "2",
  bathrooms: "1",
  pricePerMonth: "",
  description: "",
  images: "",
  isAvailable: true,
});

function unitToForm(unit: Unit): UnitFormData {
  return {
    buildingAddress: unit.buildingAddress,
    unitNumber: unit.unitNumber,
    bedrooms: String(unit.bedrooms),
    bathrooms: String(unit.bathrooms),
    pricePerMonth: getPricePerMonth(String(unit.id)),
    description: unit.description,
    images: unit.images.join("\n"),
    isAvailable: unit.isAvailable,
  };
}

interface UploadingFile {
  name: string;
  progress: number;
}

interface UnitFormProps {
  initialData?: UnitFormData;
  onSave: (data: UnitFormData) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
  title: string;
}

function UnitForm({
  initialData,
  onSave,
  onCancel,
  isSaving,
  title,
}: UnitFormProps) {
  const [form, setForm] = useState<UnitFormData>(initialData ?? emptyForm());
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: keyof UnitFormData, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(form);
  };

  const currentImages = form.images
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const removeImage = (indexToRemove: number) => {
    const updated = currentImages.filter((_, i) => i !== indexToRemove);
    setForm((prev) => ({ ...prev, images: updated.join("\n") }));
  };

  const processFiles = async (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const validFiles = fileArray.filter((f) => f.type.startsWith("image/"));

    if (validFiles.length === 0) {
      toast.error("Please select image files only (JPG, PNG, WebP, etc.)");
      return;
    }

    // Initialize progress trackers
    const newUploading = validFiles.map((f) => ({ name: f.name, progress: 0 }));
    setUploadingFiles((prev) => [...prev, ...newUploading]);

    const newUrls: string[] = [];

    await Promise.all(
      validFiles.map(async (file, fileIdx) => {
        return new Promise<void>((resolve) => {
          const reader = new FileReader();

          reader.onprogress = (e) => {
            if (e.lengthComputable) {
              const pct = Math.round((e.loaded / e.total) * 90);
              setUploadingFiles((prev) =>
                prev.map((item, i) =>
                  i === prev.length - validFiles.length + fileIdx
                    ? { ...item, progress: pct }
                    : item,
                ),
              );
            }
          };

          reader.onload = (e) => {
            const dataUrl = e.target?.result as string;
            if (dataUrl) {
              newUrls[fileIdx] = dataUrl;
              setUploadingFiles((prev) =>
                prev.map((item, i) =>
                  i === prev.length - validFiles.length + fileIdx
                    ? { ...item, progress: 100 }
                    : item,
                ),
              );
            }
            resolve();
          };

          reader.onerror = () => {
            toast.error(`Failed to read ${file.name}`);
            resolve();
          };

          reader.readAsDataURL(file);
        });
      }),
    );

    // Add successful uploads to the form
    const successfulUrls = newUrls.filter(Boolean);
    if (successfulUrls.length > 0) {
      setForm((prev) => {
        const existing = prev.images
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        const combined = [...existing, ...successfulUrls];
        return { ...prev, images: combined.join("\n") };
      });
      toast.success(
        `${successfulUrls.length} photo${successfulUrls.length !== 1 ? "s" : ""} uploaded`,
      );
    }

    // Clear uploading indicators after short delay
    setTimeout(() => {
      setUploadingFiles((prev) =>
        prev.filter((_, i) => i < prev.length - validFiles.length),
      );
    }, 1200);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
      // Reset input so same file can be re-selected
      e.target.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => setIsDragOver(false);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="font-semibold text-base text-foreground">{title}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 space-y-1.5">
          <Label htmlFor="buildingAddress">Building Address</Label>
          <Input
            id="buildingAddress"
            data-ocid="admin.building.input"
            value={form.buildingAddress}
            onChange={(e) => handleChange("buildingAddress", e.target.value)}
            placeholder="e.g. 526 Whitener Dr, Dalton, GA"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="unitNumber">Unit Number</Label>
          <Input
            id="unitNumber"
            data-ocid="admin.unit.input"
            value={form.unitNumber}
            onChange={(e) => handleChange("unitNumber", e.target.value)}
            placeholder="e.g. 1"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="bedrooms">Bedrooms</Label>
          <Input
            id="bedrooms"
            data-ocid="admin.beds.input"
            type="number"
            min="0"
            step="1"
            value={form.bedrooms}
            onChange={(e) => handleChange("bedrooms", e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="bathrooms">Bathrooms</Label>
          <Input
            id="bathrooms"
            data-ocid="admin.baths.input"
            type="number"
            min="0"
            step="0.5"
            value={form.bathrooms}
            onChange={(e) => handleChange("bathrooms", e.target.value)}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="pricePerMonth">Price per Month ($)</Label>
          <Input
            id="pricePerMonth"
            data-ocid="admin.unit.price_input"
            type="number"
            min="0"
            step="1"
            value={form.pricePerMonth}
            onChange={(e) => handleChange("pricePerMonth", e.target.value)}
            placeholder="e.g. 850"
          />
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            data-ocid="admin.unit.textarea"
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Unit description..."
            rows={3}
            required
          />
        </div>

        {/* Photo Uploader */}
        <div className="sm:col-span-2 space-y-3">
          <Label>Photos</Label>

          {/* Drop zone */}
          <div
            data-ocid="admin.unit.dropzone"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              isDragOver ? "border-primary bg-primary/5" : "border-border"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileSelect}
            />
            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">
              Drop images here or{" "}
              <button
                type="button"
                data-ocid="admin.unit.upload_button"
                className="text-primary underline underline-offset-2 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                click to upload
              </button>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              JPG, PNG, WebP — multiple files supported
            </p>
          </div>

          {/* Upload progress */}
          {uploadingFiles.length > 0 && (
            <div data-ocid="admin.unit.loading_state" className="space-y-2">
              {uploadingFiles.map((file) => (
                <div key={file.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="truncate max-w-[200px]">{file.name}</span>
                    <span>{file.progress}%</span>
                  </div>
                  <Progress value={file.progress} className="h-1.5" />
                </div>
              ))}
            </div>
          )}

          {/* Image thumbnails */}
          {currentImages.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {currentImages.map((url, idx) => (
                <div
                  key={url}
                  className="relative group aspect-square rounded-md overflow-hidden border border-border bg-muted"
                >
                  <img
                    src={url}
                    alt={`Unit view ${idx + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-colors">
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity bg-destructive text-destructive-foreground rounded-full p-1 hover:bg-destructive/90"
                      aria-label={`Remove image ${idx + 1}`}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-muted-foreground py-1">
              <ImageIcon className="h-4 w-4 shrink-0" />
              <span>No photos added yet</span>
            </div>
          )}
        </div>

        <div className="sm:col-span-2 flex items-center gap-3 pt-1">
          <Switch
            id="isAvailable"
            data-ocid="admin.unit.switch"
            checked={form.isAvailable}
            onCheckedChange={(checked) => handleChange("isAvailable", checked)}
          />
          <Label htmlFor="isAvailable" className="cursor-pointer">
            {form.isAvailable
              ? "Available for rent"
              : "Not currently available"}
          </Label>
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <Button
          type="submit"
          data-ocid="admin.unit.save_button"
          disabled={isSaving}
          className="flex-1 sm:flex-none"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Check className="h-4 w-4 mr-2" />
              Save Unit
            </>
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          data-ocid="admin.unit.cancel_button"
          onClick={onCancel}
          disabled={isSaving}
        >
          <X className="h-4 w-4 mr-2" />
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [heroPreview, setHeroPreview] = useState<string | null>(getHeroImage);
  const [heroIsDragOver, setHeroIsDragOver] = useState(false);
  const heroFileInputRef = useRef<HTMLInputElement>(null);

  const { data: units, isLoading } = useGetUnits();
  const addUnit = useAddUnit();
  const updateUnit = useUpdateUnit();
  const deleteUnit = useDeleteUnit();

  useEffect(() => {
    document.title = "Admin - Patel Properties";
  }, []);

  const processHeroFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file (JPG, PNG, WebP, etc.)");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setHeroImage(dataUrl);
        setHeroPreview(dataUrl);
        toast.success("Hero image updated! Refresh the homepage to see it.");
      }
    };
    reader.onerror = () => toast.error("Failed to read the image file.");
    reader.readAsDataURL(file);
  };

  const handleHeroFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processHeroFile(file);
      e.target.value = "";
    }
  };

  const handleHeroDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setHeroIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processHeroFile(file);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordError("");
    } else {
      setPasswordError("Incorrect password. Please try again.");
      setPasswordInput("");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput("");
    setPasswordError("");
    setEditingId(null);
    setIsAddingNew(false);
  };

  const parseImages = (raw: string): string[] =>
    raw
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSaveNew = async (data: UnitFormData) => {
    try {
      const newId = await addUnit.mutateAsync({
        buildingAddress: data.buildingAddress,
        unitNumber: data.unitNumber,
        bedrooms: BigInt(Number.parseInt(data.bedrooms) || 2),
        bathrooms: Number.parseFloat(data.bathrooms) || 1,
        description: data.description,
        images: parseImages(data.images),
        isAvailable: data.isAvailable,
      });
      if (data.pricePerMonth) {
        setPricePerMonth(String(newId), data.pricePerMonth);
      }
      setIsAddingNew(false);
      toast.success("Unit added successfully");
    } catch {
      toast.error("Failed to add unit");
    }
  };

  const handleSaveEdit = async (data: UnitFormData) => {
    if (editingId === null) return;
    try {
      setPricePerMonth(String(editingId), data.pricePerMonth);
      await updateUnit.mutateAsync({
        id: editingId,
        buildingAddress: data.buildingAddress,
        unitNumber: data.unitNumber,
        bedrooms: BigInt(Number.parseInt(data.bedrooms) || 2),
        bathrooms: Number.parseFloat(data.bathrooms) || 1,
        description: data.description,
        images: parseImages(data.images),
        isAvailable: data.isAvailable,
      });
      setEditingId(null);
      toast.success("Unit updated successfully");
    } catch {
      toast.error("Failed to update unit");
    }
  };

  const handleDelete = async (id: bigint) => {
    try {
      await deleteUnit.mutateAsync(id);
      toast.success("Unit deleted");
    } catch {
      toast.error("Failed to delete unit");
    }
  };

  // Group units by building address
  const groupedUnits: Record<string, Unit[]> = {};
  if (units) {
    for (const unit of units) {
      if (!groupedUnits[unit.buildingAddress]) {
        groupedUnits[unit.buildingAddress] = [];
      }
      groupedUnits[unit.buildingAddress].push(unit);
    }
    for (const address in groupedUnits) {
      groupedUnits[address].sort((a, b) => {
        const numA = Number.parseInt(a.unitNumber) || 0;
        const numB = Number.parseInt(b.unitNumber) || 0;
        return numA - numB;
      });
    }
  }
  const buildingAddresses = Object.keys(groupedUnits).sort();

  // Password gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
        <Card className="w-full max-w-sm">
          <CardHeader className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <KeyRound className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl">Admin Login</CardTitle>
            <p className="text-muted-foreground text-sm">
              Enter the admin password to continue
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  data-ocid="admin.password_input"
                  type="password"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setPasswordError("");
                  }}
                  placeholder="Enter admin password"
                  autoFocus
                  required
                />
              </div>

              {passwordError && (
                <p
                  data-ocid="admin.error_state"
                  className="text-sm text-destructive font-medium"
                  role="alert"
                >
                  {passwordError}
                </p>
              )}

              <Button
                type="submit"
                data-ocid="admin.submit_button"
                className="w-full"
                size="lg"
              >
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Admin panel
  return (
    <div className="min-h-[calc(100vh-4rem)] py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Property Admin</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage units, availability, photos, and details
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setIsAddingNew(true);
                setEditingId(null);
              }}
              data-ocid="admin.add_unit_button"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Unit
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
              data-ocid="admin.logout_button"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Site Settings — Hero Image */}
        <Card data-ocid="admin.settings.panel" className="mb-8">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-primary" />
              Site Settings
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Upload a new hero image for the homepage
            </p>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              {/* Current preview */}
              <div className="shrink-0">
                <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                  Current Image
                </p>
                <div className="w-48 h-32 rounded-lg overflow-hidden border border-border bg-muted flex items-center justify-center">
                  {heroPreview ? (
                    <img
                      src={heroPreview}
                      alt="Hero preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center p-3">
                      <ImageIcon className="h-6 w-6 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-xs text-muted-foreground">
                        Default image
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Upload zone */}
              <div className="flex-1 w-full">
                <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                  Upload New Image
                </p>
                <div
                  data-ocid="admin.settings.dropzone"
                  onDrop={handleHeroDrop}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setHeroIsDragOver(true);
                  }}
                  onDragLeave={() => setHeroIsDragOver(false)}
                  className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                    heroIsDragOver
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <input
                    ref={heroFileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleHeroFileSelect}
                  />
                  <Upload className="h-7 w-7 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">
                    Drop image here or{" "}
                    <button
                      type="button"
                      data-ocid="admin.settings.upload_button"
                      className="text-primary underline underline-offset-2 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded cursor-pointer"
                      onClick={() => heroFileInputRef.current?.click()}
                    >
                      click to upload
                    </button>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    JPG, PNG, WebP — recommended 1920×600px
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Add New Unit Form */}
        {isAddingNew && (
          <Card className="mb-8 border-primary/30 bg-primary/5">
            <CardContent className="pt-6">
              <UnitForm
                title="Add New Unit"
                onSave={handleSaveNew}
                onCancel={() => setIsAddingNew(false)}
                isSaving={addUnit.isPending}
              />
            </CardContent>
          </Card>
        )}

        {/* Units list */}
        {isLoading ? (
          <div data-ocid="units.loading_state" className="space-y-8">
            {[1, 2].map((i) => (
              <div key={i}>
                <Skeleton className="h-7 w-56 mb-4" />
                <div className="space-y-3">
                  {Array.from(
                    { length: 3 },
                    (_, j) => `admin-skel-${i}-${j}`,
                  ).map((skelKey) => (
                    <Skeleton
                      key={skelKey}
                      className="h-16 w-full rounded-lg"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : buildingAddresses.length === 0 && !isAddingNew ? (
          <div
            data-ocid="units.empty_state"
            className="text-center py-16 border-2 border-dashed border-border rounded-xl"
          >
            <Building2 className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">
              No units yet. Add your first unit to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {buildingAddresses.map((address) => {
              const buildingUnits = groupedUnits[address];

              return (
                <section key={address}>
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                    <Building2 className="h-5 w-5 text-primary shrink-0" />
                    <h2 className="text-xl font-semibold">{address}</h2>
                    <Badge variant="secondary" className="ml-auto">
                      {buildingUnits.length} unit
                      {buildingUnits.length !== 1 ? "s" : ""}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    {buildingUnits.map((unit, idx) => {
                      const isEditing = editingId === unit.id;
                      const globalIndex =
                        (units ?? []).findIndex((u) => u.id === unit.id) + 1;

                      return (
                        <div key={String(unit.id)}>
                          {isEditing ? (
                            <Card className="border-primary/40 bg-primary/5">
                              <CardContent className="pt-6">
                                <UnitForm
                                  title={`Edit Unit ${unit.unitNumber}`}
                                  initialData={unitToForm(unit)}
                                  onSave={handleSaveEdit}
                                  onCancel={() => setEditingId(null)}
                                  isSaving={updateUnit.isPending}
                                />
                              </CardContent>
                            </Card>
                          ) : (
                            <Card className="hover:shadow-sm transition-shadow">
                              <CardContent className="py-4 px-5">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className="font-semibold text-base">
                                        Unit {unit.unitNumber}
                                      </span>
                                      {unit.isAvailable ? (
                                        <Badge className="bg-green-100 text-green-800 border-green-200 text-xs">
                                          Available
                                        </Badge>
                                      ) : (
                                        <Badge
                                          variant="secondary"
                                          className="bg-gray-100 text-gray-600 text-xs"
                                        >
                                          Not Available
                                        </Badge>
                                      )}
                                    </div>
                                    <p className="text-muted-foreground text-sm mt-0.5">
                                      {unit.bedrooms} bed · {unit.bathrooms}{" "}
                                      bath · {unit.images.length} photo
                                      {unit.images.length !== 1 ? "s" : ""}
                                    </p>
                                    <p className="text-sm text-muted-foreground truncate mt-0.5 max-w-lg">
                                      {unit.description}
                                    </p>
                                  </div>

                                  <div className="flex gap-2 shrink-0">
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      data-ocid={`admin.unit.edit_button.${idx + 1}`}
                                      onClick={() => {
                                        setEditingId(unit.id);
                                        setIsAddingNew(false);
                                      }}
                                    >
                                      <Pencil className="h-3.5 w-3.5 mr-1.5" />
                                      Edit
                                    </Button>

                                    <AlertDialog>
                                      <AlertDialogTrigger asChild>
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          className="text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/30"
                                          data-ocid={`admin.unit.delete_button.${globalIndex}`}
                                        >
                                          <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                                          Delete
                                        </Button>
                                      </AlertDialogTrigger>
                                      <AlertDialogContent>
                                        <AlertDialogHeader>
                                          <AlertDialogTitle>
                                            Delete Unit {unit.unitNumber}?
                                          </AlertDialogTitle>
                                          <AlertDialogDescription>
                                            This will permanently remove Unit{" "}
                                            {unit.unitNumber} at{" "}
                                            {unit.buildingAddress} from the
                                            system. This action cannot be
                                            undone.
                                          </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                          <AlertDialogCancel data-ocid="admin.unit.cancel_button">
                                            Cancel
                                          </AlertDialogCancel>
                                          <AlertDialogAction
                                            data-ocid="admin.unit.confirm_button"
                                            onClick={() =>
                                              handleDelete(unit.id)
                                            }
                                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                          >
                                            {deleteUnit.isPending ? (
                                              <Loader2 className="h-4 w-4 animate-spin" />
                                            ) : (
                                              "Delete Unit"
                                            )}
                                          </AlertDialogAction>
                                        </AlertDialogFooter>
                                      </AlertDialogContent>
                                    </AlertDialog>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
