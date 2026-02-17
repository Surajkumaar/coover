import { Link } from '~/components/Link';
import { ArrowRight } from 'lucide-react';

interface MegaMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MegaMenu({ isOpen, onClose }: MegaMenuProps) {
    if (!isOpen) return null;

    const sportsCategories = [
        {
            title: 'Product of the month',
            items: ['Product of the month'],
            highlight: true,
        },
        {
            title: 'Outdoor Sports',
            items: [
                'Hiking & Trekking',
                'Camping',
                'Wildlife Watching',
                'Skiing & Snowboarding',
                'Rock Climbing & Mountaineering',
                'Fishing',
                'Horse Riding',
            ],
        },
        {
            title: 'Team Sports',
            items: [
                'Football',
                'Basketball',
                'Cricket',
                'Volleyball',
                'Hockey',
                'Rugby',
                'Baseball',
            ],
        },
        {
            title: 'Running & Walking',
            items: ['Running', 'Walking'],
        },
        {
            title: 'Fitness Sports & Yoga',
            items: [
                'Fitness & Gym',
                'Yoga',
                'Kids Sports & Gymnastics',
                'Boxing & Martial Arts',
                'Installation & Service',
            ],
        },
        {
            title: 'Cycling',
            items: ['Cycling', 'Cycle Servicing'],
        },
        {
            title: 'Water Sports',
            items: [
                'Swimming',
                'Surfing & Beach Sports',
                'Snorkelling & Diving',
                'Kayaking & Stand Up Paddle',
                'Sailing',
            ],
        },
        {
            title: 'Roller Sports',
            items: ['Skating', 'Skateboarding', 'Scooter'],
        },
        {
            title: 'Racket Sports',
            items: [
                'Badminton',
                'Tennis',
                'Table Tennis',
                'Squash',
                'Padel',
            ],
        },
        {
            title: 'Explore A New Sport',
            items: [
                'Golf',
                'Darts',
                'Carrom',
                'Billiards',
                'Archery',
            ],
        },
    ];

    const rightSideItems = [
        { label: 'Clearance', icon: true },
        { label: 'Online Exclusive Models', icon: true },
        { label: 'New Arrivals', icon: true },
        { label: 'Support', icon: true },
        { label: 'Decathlon Stores', icon: true },
    ];

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-40"
                onClick={onClose}
            />

            {/* Mega Menu Panel */}
            <div className="fixed top-[72px] left-0 right-0 bg-white dark:bg-gray-900 shadow-2xl z-50 max-h-[calc(100vh-72px)] overflow-y-auto min-h-[400px]">
                <div className="max-w-[1920px] mx-auto">
                    <div className="flex">
                        {/* Left Side - Categories */}
                        <div className="flex-1 p-8 grid grid-cols-5 gap-8">
                            {sportsCategories.map((category, idx) => (
                                <div key={idx}>
                                    <h3 className={`font-bold mb-3 text-sm ${category.highlight
                                        ? 'text-blue-600 dark:text-blue-400'
                                        : 'text-gray-900 dark:text-white'
                                        }`}>
                                        {category.title}
                                    </h3>
                                    <ul className="space-y-2">
                                        {category.items.map((item, itemIdx) => (
                                            <li key={itemIdx}>
                                                <Link
                                                    to="#"
                                                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                                    onClick={onClose}
                                                >
                                                    {item}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* Right Side - Quick Links */}
                        <div className="w-64 bg-blue-600 dark:bg-blue-700 p-6">
                            <button className="w-full bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 font-bold py-3 px-4 rounded-lg mb-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                                DOWNLOAD NOW
                            </button>
                            <ul className="space-y-3">
                                {rightSideItems.map((item, idx) => (
                                    <li key={idx}>
                                        <Link
                                            to="#"
                                            className="flex items-center justify-between text-white hover:text-gray-200 transition-colors text-sm"
                                            onClick={onClose}
                                        >
                                            <span>{item.label}</span>
                                            {item.icon && <ArrowRight className="w-4 h-4" />}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Top Navigation Tabs */}
                    <div className="border-t border-gray-200 dark:border-gray-700">
                        <div className="flex gap-8 px-8 py-3">
                            <Link
                                to="#"
                                className="text-sm font-semibold text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 pb-3"
                                onClick={onClose}
                            >
                                All Sports
                            </Link>
                            <Link
                                to="#"
                                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white pb-3"
                                onClick={onClose}
                            >
                                Men Collection
                            </Link>
                            <Link
                                to="#"
                                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white pb-3"
                                onClick={onClose}
                            >
                                Women Collection
                            </Link>
                            <Link
                                to="#"
                                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white pb-3"
                                onClick={onClose}
                            >
                                Kids Collection
                            </Link>
                            <Link
                                to="#"
                                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white pb-3"
                                onClick={onClose}
                            >
                                Gift Cards
                            </Link>
                            <Link
                                to="#"
                                className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white pb-3"
                                onClick={onClose}
                            >
                                Partner Brands
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
