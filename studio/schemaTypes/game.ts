import { defineField, defineType } from 'sanity';

export const game = defineType({
    name: 'game',
    title: 'Game',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Game Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),

        defineField({
            name: 'tagline',
            title: 'Tagline',
            type: 'string',
        }),

        defineField({
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 4,
        }),

        defineField({
            name: 'story',
            title: 'story',
            type: 'array',
            of: [{ type: 'block' }],
        }),

        defineField({
            name: 'thumbnail',
            title: 'Thumbnail',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),

        defineField({
            name: 'hero',
            title: 'Hero',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),

        defineField({
            name: 'skills',
            title: 'Learning Adventures',
            description: 'Skills children develop through gameplay.',
            type: 'array',
            of: [{ type: 'string' }],
            validation: (Rule) => Rule.min(1).max(5),
        }),

        defineField({
            name: 'gameCharacters',
            title: 'Game Characters',
            type: 'array',
            of: [{ type: 'gameCharacter' }],
            description: 'Characters featured in this game.',
        }),

        defineField({
            name: 'gameplayHighlights',
            title: 'Gameplay Highlights',
            type: 'array',
            of: [{ type: 'gameplayHighlight' }],
            description: 'Showcase interesting gameplay mechanics and features.',
        }),

        defineField({
            name: 'downloadClicks',
            title: 'Download Clicks',
            type: 'number',
            initialValue: 0,
            readOnly: false,
        })
    ],
});