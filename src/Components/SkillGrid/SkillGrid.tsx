import type { SkillGroups } from '../../data/skills';

interface SkillGridProps {
  groups: SkillGroups;
}

/** Renders skill categories as cards. Shared by the Tools & Tech and NetSuite pages. */
const SkillGrid: React.FC<SkillGridProps> = ({ groups }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {Object.entries(groups).map(([category, items]) => (
      <div key={category} className="bg-midGray border border-gray-700 shadow-lg rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-orange-400 mb-4">{category}</h3>
        <ul className="space-y-2 text-white">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-400 rounded-full shrink-0" aria-hidden="true"></span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default SkillGrid;
