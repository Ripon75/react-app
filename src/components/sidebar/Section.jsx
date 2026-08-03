const Section = ({ title }) => (
    <div className="pt-4 pb-1 section-title">
        <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider sidebar-text whitespace-nowrap">
            {title}
        </p>
        <div className="hidden collapse-dots text-gray-400 text-center">
            <i className="ph ph-dots-three text-xl"></i>
        </div>
    </div>
);

export default Section;
