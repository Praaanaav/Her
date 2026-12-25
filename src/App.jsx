/* =========================================
   App
   =========================================
   Root shell with smooth-scroll snap container.
   Renders Chapters 01-07 inside reusable ChapterSections.
   ========================================= */

import { ChapterSection } from './components/ChapterSection';
import Chapter01 from './sections/Chapter01';
import Chapter02 from './sections/Chapter02';
import Chapter03 from './sections/Chapter03';
import Chapter04 from './sections/Chapter04';
import Chapter05 from './sections/Chapter05';
import Chapter06 from './sections/Chapter06';
import Chapter07 from './sections/Chapter07';
import { LibraryAudioProvider } from './components/LibraryAudioManager';

export default function App() {
  return (
    <div className="scroll-container">
      <ChapterSection index={1} total={7}>
        <Chapter01 />
      </ChapterSection>
      <LibraryAudioProvider>
        <ChapterSection index={2} total={7} chapter="chapter2">
          <Chapter02 />
        </ChapterSection>
      </LibraryAudioProvider>
      <ChapterSection index={3} total={7} chapter="chapter3">
        <Chapter03 />
      </ChapterSection>
      <ChapterSection index={4} total={7} chapter="chapter4">
        <Chapter04 />
      </ChapterSection>
      <ChapterSection index={5} total={7} chapter="chapter5">
        <Chapter05 />
      </ChapterSection>
      <ChapterSection index={6} total={7} chapter="chapter6">
        <Chapter06 />
      </ChapterSection>
      <ChapterSection index={7} total={7} chapter="chapter7">
        <Chapter07 />
      </ChapterSection>
    </div>
  );
}
