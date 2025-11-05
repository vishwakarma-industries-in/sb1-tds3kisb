import { FileNode } from '../types';
import { v4 as uuidv4 } from 'uuid';

export class FileSystemManager {
  private files: FileNode[] = [];
  private listeners: Array<(files: FileNode[]) => void> = [];

  constructor(initialFiles: FileNode[]) {
    this.files = initialFiles;
  }

  subscribe(listener: (files: FileNode[]) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(listener => listener([...this.files]));
  }

  getFiles(): FileNode[] {
    return [...this.files];
  }

  findFileById(id: string): FileNode | null {
    const search = (files: FileNode[]): FileNode | null => {
      for (const file of files) {
        if (file.id === id) return file;
        if (file.children) {
          const found = search(file.children);
          if (found) return found;
        }
      }
      return null;
    };
    return search(this.files);
  }

  findFileByPath(path: string): FileNode | null {
    const search = (files: FileNode[]): FileNode | null => {
      for (const file of files) {
        if (file.path === path) return file;
        if (file.children) {
          const found = search(file.children);
          if (found) return found;
        }
      }
      return null;
    };
    return search(this.files);
  }

  createFile(parentId: string, name: string, content: string = ''): FileNode {
    const newFile: FileNode = {
      id: uuidv4(),
      name,
      type: 'file',
      path: this.generatePath(parentId, name),
      content,
      modified: false,
      size: content.length,
      lastModified: new Date()
    };

    this.addFileToParent(parentId, newFile);
    this.notify();
    return newFile;
  }

  createFolder(parentId: string, name: string): FileNode {
    const newFolder: FileNode = {
      id: uuidv4(),
      name,
      type: 'folder',
      path: this.generatePath(parentId, name),
      children: [],
      expanded: false,
      lastModified: new Date()
    };

    this.addFileToParent(parentId, newFolder);
    this.notify();
    return newFolder;
  }

  private addFileToParent(parentId: string, newFile: FileNode) {
    if (parentId === 'root') {
      this.files.push(newFile);
      return;
    }

    const updateFiles = (files: FileNode[]): FileNode[] => {
      return files.map(file => {
        if (file.id === parentId && file.type === 'folder') {
          return {
            ...file,
            children: [...(file.children || []), newFile]
          };
        }
        if (file.children) {
          return {
            ...file,
            children: updateFiles(file.children)
          };
        }
        return file;
      });
    };

    this.files = updateFiles(this.files);
  }

  updateFile(id: string, content: string): void {
    const updateFiles = (files: FileNode[]): FileNode[] => {
      return files.map(file => {
        if (file.id === id) {
          return {
            ...file,
            content,
            modified: true,
            size: content.length,
            lastModified: new Date()
          };
        }
        if (file.children) {
          return {
            ...file,
            children: updateFiles(file.children)
          };
        }
        return file;
      });
    };

    this.files = updateFiles(this.files);
    this.notify();
  }

  deleteFile(id: string): void {
    const removeFromFiles = (files: FileNode[]): FileNode[] => {
      return files.filter(file => {
        if (file.id === id) return false;
        if (file.children) {
          file.children = removeFromFiles(file.children);
        }
        return true;
      });
    };

    this.files = removeFromFiles(this.files);
    this.notify();
  }

  renameFile(id: string, newName: string): void {
    const updateFiles = (files: FileNode[]): FileNode[] => {
      return files.map(file => {
        if (file.id === id) {
          const newPath = file.path.replace(file.name, newName);
          return {
            ...file,
            name: newName,
            path: newPath,
            lastModified: new Date()
          };
        }
        if (file.children) {
          return {
            ...file,
            children: updateFiles(file.children)
          };
        }
        return file;
      });
    };

    this.files = updateFiles(this.files);
    this.notify();
  }

  toggleFolder(id: string): void {
    const updateFiles = (files: FileNode[]): FileNode[] => {
      return files.map(file => {
        if (file.id === id && file.type === 'folder') {
          return {
            ...file,
            expanded: !file.expanded
          };
        }
        if (file.children) {
          return {
            ...file,
            children: updateFiles(file.children)
          };
        }
        return file;
      });
    };

    this.files = updateFiles(this.files);
    this.notify();
  }

  private generatePath(parentId: string, name: string): string {
    if (parentId === 'root') {
      return name;
    }

    const parent = this.findFileById(parentId);
    return parent ? `${parent.path}/${name}` : name;
  }

  searchFiles(query: string): FileNode[] {
    const results: FileNode[] = [];
    
    const search = (files: FileNode[]) => {
      files.forEach(file => {
        if (file.name.toLowerCase().includes(query.toLowerCase()) ||
            (file.content && file.content.toLowerCase().includes(query.toLowerCase()))) {
          results.push(file);
        }
        if (file.children) {
          search(file.children);
        }
      });
    };

    search(this.files);
    return results;
  }

  getFileStats(): {
    totalFiles: number;
    totalFolders: number;
    totalSize: number;
    modifiedFiles: number;
  } {
    let totalFiles = 0;
    let totalFolders = 0;
    let totalSize = 0;
    let modifiedFiles = 0;

    const analyze = (files: FileNode[]) => {
      files.forEach(file => {
        if (file.type === 'file') {
          totalFiles++;
          totalSize += file.size || 0;
          if (file.modified) modifiedFiles++;
        } else {
          totalFolders++;
        }
        if (file.children) {
          analyze(file.children);
        }
      });
    };

    analyze(this.files);

    return {
      totalFiles,
      totalFolders,
      totalSize,
      modifiedFiles
    };
  }

  exportProject(): string {
    return JSON.stringify({
      name: 'NeuroX Project',
      version: '1.0.0',
      created: new Date().toISOString(),
      creator: 'Abhishek Vishwakarma',
      company: 'Vishwakarma Industries',
      files: this.files
    }, null, 2);
  }

  importProject(projectData: string): void {
    try {
      const data = JSON.parse(projectData);
      if (data.files && Array.isArray(data.files)) {
        this.files = data.files;
        this.notify();
      }
    } catch (error) {
      console.error('Failed to import project:', error);
    }
  }
}