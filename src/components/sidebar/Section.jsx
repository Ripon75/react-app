import { DotsThree } from '@phosphor-icons/react';

const Section = ({ title }) => (
    <div className="pt-4 pb-1 section-title">
        <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider sidebar-text whitespace-nowrap">
            {title}
        </p>
        <div className="hidden collapse-dots text-gray-400 text-center">
            <DotsThree size={20} className="mx-auto" />
        </div>
    </div>
);

export default Section;
