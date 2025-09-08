"use client";

import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { UploadDialog } from './upload-dialog';
import { useState } from 'react';

type MediaControlsProps = {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  sortOrder: string;
  onSortOrderChange: (value: any) => void;
  mediaType: 'audio' | 'video';
};

export function MediaControls({
  searchTerm,
  onSearchTermChange,
  sortOrder,
  onSortOrderChange,
  mediaType,
}: MediaControlsProps) {
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col md:flex-row items-center gap-4 w-full">
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search media..."
              value={searchTerm}
              onChange={(e) => onSearchTermChange(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={sortOrder} onValueChange={onSortOrderChange}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date-desc">Newest First</SelectItem>
              <SelectItem value="date-asc">Oldest First</SelectItem>
              <SelectItem value="name-asc">Name (A-Z)</SelectItem>
              <SelectItem value="name-desc">Name (Z-A)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          onClick={() => setIsUploadDialogOpen(true)}
          className="w-full md:w-auto"
        >
          <Upload className="mr-2 h-4 w-4" />
          Cargar
        </Button>
      </div>
      <UploadDialog
        isOpen={isUploadDialogOpen}
        onOpenChange={setIsUploadDialogOpen}
        mediaType={mediaType}
      />
    </>
  );
}
