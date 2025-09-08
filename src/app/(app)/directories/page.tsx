import { directories, Directory, MediaFile } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Folder, Music, Video } from 'lucide-react';

function renderNode(node: Directory | MediaFile) {
  if (node.type === 'folder') {
    return (
      <AccordionItem value={node.path} key={node.path}>
        <AccordionTrigger>
          <div className="flex items-center gap-2">
            <Folder className="h-5 w-5 text-primary" />
            <span className="font-medium">{node.name}</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="pl-6 border-l-2 border-dashed ml-2">
            {node.children.length > 0 ? (
              <Accordion type="multiple" className="w-full">
                {node.children.map(renderNode)}
              </Accordion>
            ) : (
              <p className="text-muted-foreground italic p-4">Folder is empty.</p>
            )}
          </div>
        </AccordionContent>
      </AccordionItem>
    );
  } else {
    // MediaFile
    return (
      <div className="flex items-center gap-2 py-2 px-4" key={node.id}>
        {node.type === 'audio' ? (
          <Music className="h-5 w-5 text-muted-foreground" />
        ) : (
          <Video className="h-5 w-5 text-muted-foreground" />
        )}
        <span>{node.name}</span>
      </div>
    );
  }
}

export default function DirectoriesPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">Directories</h2>
      </div>
      <div className="rounded-lg border p-4">
        <Accordion type="multiple" className="w-full">
          {directories.map(renderNode)}
        </Accordion>
      </div>
    </div>
  );
}
