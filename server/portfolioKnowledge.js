import { profile } from "../src/data/profile.js";
import { projects } from "../src/data/projects.js";
import { skillGroups } from "../src/data/skills.js";
import {
    education,
    certifications,
} from "../src/data/education.js";

function toText(value) {
    return typeof value === "string"
        ? value.trim()
        : "";
}

function toList(value) {
    return Array.isArray(value)
        ? value.map(toText).filter(Boolean)
        : [];
}

export const portfolioKnowledge = {

    profile: {
        role: toText(profile.role),
    },

    skills: skillGroups.map((group) => ({
        category: toText(group.title),
        technologies: group.items.map(
            (item) => item.name
        ),
    })),

    projects: projects.map((project) => ({
        title: toText(project.title),
        category: toText(project.category),
        description: toText(project.description),
        technologies: toList(project.stack),
        highlights: toList(project.highlights),
    })),

    education: education.map((item) => ({
        title: toText(item.title),
        institution: toText(item.institution),
        period: toText(item.period),
        description: toText(item.description),
        subjects: toList(item.subjects),
    })),

    certifications: certifications.map((item) => ({
        title: toText(item.title),
        issuer: toText(item.issuer),
        date: toText(item.date),
        description: toText(item.description),
    })),

};