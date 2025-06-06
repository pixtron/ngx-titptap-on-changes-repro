import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Editor } from '@tiptap/core';
import { Bold } from '@tiptap/extension-bold';
import { Document } from '@tiptap/extension-document'
import { Paragraph } from '@tiptap/extension-paragraph';
import { Text } from '@tiptap/extension-text';
import { Image } from '@tiptap/extension-image'
import { TiptapEditorDirective } from 'ngx-tiptap';

type EditorType = 'simple' | 'advanced';

const createEditor = (type: EditorType) => {
  const extensions = [Document, Text, Bold, Paragraph];

  if(type === 'advanced') extensions.push(Image);

  return new Editor({extensions});
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, TiptapEditorDirective],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  private changeDetectorRef = inject(ChangeDetectorRef);

  editor = signal<Editor | null>(createEditor('simple'));

  value = '<p>Hello, <strong>Tiptap!</strong></p><img src="https://placehold.co/800x400/6A00F5/white" />';


  changeEditor(type: EditorType) {
    this.editor()?.destroy();

    this.editor.set(null);
    // extra change detection cycle needed to destroy the `tiptap-editor` and avoid reuse
    this.changeDetectorRef.detectChanges();

    this.editor.set(createEditor(type));
  }

  ngOnDestroy(): void {
    this.editor()?.destroy();
  }
}
