'use client';

import Modal from '@/components/ui/Modal';
import LeadForm from '@/components/ui/LeadForm';
import ProjectImage from '@/components/ui/ProjectImage';
import { ModalProvider, useModal } from '@/context/ModalContext';
import { modalContent } from '@/data/greystoneData';

function ModalBody({ modal }) {
  if (modal.type === 'project') {
    const { project } = modal;

    return (
      <>
        <div className="rounded-2xl bg-stone-50 p-4">
          <ProjectImage
            projectId={project.id}
            alt={`Визуализация проекта ${project.name}`}
            sizes="(min-width: 768px) 640px, 85vw"
            aspectRatio="aspect-video"
            className="rounded-xl"
          />
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xs uppercase tracking-wide text-stone-400">Площадь</p>
              <p className="mt-1 text-sm font-semibold text-[#163E30]">{project.area}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-stone-400">Спальни</p>
              <p className="mt-1 text-sm font-semibold text-[#163E30]">{project.bedrooms}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-stone-400">Стоимость</p>
              <p className="mt-1 text-sm font-semibold text-[#206644]">{project.price}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-stone-600">{project.description}</p>
        </div>
        <div className="mt-6">
          <LeadForm
            description={modalContent.project.description}
            buttonLabel={modalContent.project.buttonLabel}
            source={project.name}
          />
        </div>
      </>
    );
  }

  const content = modalContent[modal.type];

  return (
    <LeadForm
      description={content.description}
      buttonLabel={content.buttonLabel}
      source={modal.type}
    />
  );
}

function LandingContent({ children }) {
  const { modal, closeModal } = useModal();

  const title = modal?.type === 'project' ? `Проект ${modal.project.name}` : modalContent[modal?.type]?.title;

  return (
    <>
      {children}
      <Modal isOpen={Boolean(modal)} onClose={closeModal} title={title}>
        {modal && <ModalBody modal={modal} />}
      </Modal>
    </>
  );
}

export default function LandingShell({ children }) {
  return (
    <ModalProvider>
      <LandingContent>{children}</LandingContent>
    </ModalProvider>
  );
}
