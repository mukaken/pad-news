---
layout: post
title: "The official blog's June update: comparing versions in PAD, and an action that opens a Power Apps app from a flow"
date: 2026-06-11 09:00:00 +0900
categories: [blog]
summary: "This article introduces two PAD features from the June 2026 Power Platform update post. We also added, from the official documentation, the rules for calling a flow's subflows from an app."
sources:
  - title: "What's new in Power Platform: June 2026 feature update (Microsoft Power Platform Blog, June 11, 2026)"
    url: "https://www.microsoft.com/en-us/power-platform/blog/2026/06/11/whats-new-in-power-platform-june-2026-feature-update/"
  - title: "Version control in Power Automate for desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/version-control"
  - title: "Power Platform actions (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/power-platform"
---

*The date is the day the original post was published. This article was written on December 25, 2026.*

The June update post introduced two PAD features. Both were added in [2605]({{ '/en/2026/05/13/pad-2605-release/' | relative_url }}).

## Version comparison

You can put two versions of a flow side by side and see what changed. You can compare subflows, actions, variables, UI elements, and images, and you can also search within the comparison view. In the "Version history" pane of the designer, choose "Compare this version" from the menu of each of the two versions, and the comparison opens. The environment and the flow must use the v2 schema.

The official documentation also gives these rules.

- You can't compare versions that contain unsaved changes.
- While the comparison window is open, the designer is read-only.
- Old versions are deleted automatically after **12 months**. Only the latest published version is kept.
- There's no limit on the number of versions you can save.

If there's a version you want to keep for longer, one way is to turn it into a separate flow with the "save as copy" option added in [2606]({{ '/en/2026/06/23/pad-2606-release/' | relative_url }}).

## The Run Power App action

This action opens a Power Apps app from a desktop flow and exchanges values with it. For example, you can build the input screen as an app and leave the work behind the scenes to PAD.

- You can pass values from the flow to the app.
- You can return the app's results to the flow.
- You can call a subflow in the flow from a button in the app, for example.

Keep these points in mind when you build one.

- **Version**: You need PAD 2.68 or later and the Microsoft Edge WebView2 Runtime.
- **Subflows you call**: Create them as local subflows. The name must start with a letter of the Latin alphabet, and **can't contain Japanese characters or spaces**.
- **One at a time**: Wait for a call to finish before you make the next one.
- **Return values are strings**: To use them as numbers or Boolean values, convert the type in the app.
- **When the action ends**: It ends when the user closes the app window or stops the flow.

It was in preview at the time of the blog post, but the [2608]({{ '/en/2026/08/19/pad-2608-release/' | relative_url }}) release notes said it was generally available. The feature is intended for attended runs.

## Which to try first

This is our own view. Version comparison is useful right away, without any change to how you build flows. If your team edits flows together, adding a step where you compare with the previous version before you publish makes it easier to notice missed fixes and unneeded changes.
