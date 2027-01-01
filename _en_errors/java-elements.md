---
layout: post
title: "Can't capture the elements of a Java app"
date: 2026-12-25 16:40:00 +0900
group: ui
categories: [errors]
summary: "What to do when PAD captures the whole window of a Java business app as a single frame. You can set up Java support from the troubleshooter."
sources:
  - title: "Troubleshoot Java UI Element Access in Power Automate for Desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/cannot-access-java-application-elements"
  - title: "Troubleshoot UI Automation and Element Detection in Power Automate for Desktop (Microsoft Learn)"
    url: "https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/element-picker-cant-see-elements"
---

By default, PAD can't see the buttons and input fields inside a Java app. The telltale sign is that the whole window becomes one large frame.

The messages come from Microsoft's pages and user posts, or are our translation of the Japanese text in PAD version 2612. We haven't reproduced these errors ourselves. In the fixes, (Microsoft) marks advice from a Microsoft page, (in-app help) the text PAD shows in the error details, (user post) a user's post, and (our note) this site's own view.
{: .muted}

## How to fix it

1. **Use the troubleshooter.** Go to "Help" > "Troubleshooter" and run the diagnostics for UI and web automation. If they find a problem under Java, close all Java apps, and then select the "Fix" button. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/cannot-access-java-application-elements))
2. **Check whether the app has its own Java.** If the diagnostics can't find Java, right-click `java.exe` in Task Manager and open the file location. The app may be using a copy of Java that's only for that app. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/cannot-access-java-application-elements))
3. **Set it up by hand.** For Java 7 and 8, you copy files into place. For Java 9 and later, you use the environment variable `JDK_JAVA_OPTIONS`. Version 2.70 and later also support some app-specific Java runtimes. Files you copied by hand for Java 7 and 8 aren't updated when PAD is updated, so copy them again after each PAD update. You need administrator rights, so follow the steps on the Microsoft page, and restart the computer at the end. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/cannot-access-java-application-elements))

## If that doesn't fix it

- Switch to using an image or OCR text as the marker, or to working with the keyboard only. Keep the display scaling and resolution the same as when you built the flow. ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/desktop-flows/ui-automation/element-picker-cant-see-elements), our note)

## Related errors

- [Failed to get UI element]({{ '/en/errors/ui-element-not-found/' | relative_url }})
- [The app runs with different permissions, or the screen is locked (UIPI)]({{ '/en/errors/app-elevated/' | relative_url }})
- [Image or text not found on screen]({{ '/en/errors/image-text-not-found/' | relative_url }})

## Related feature articles

- [PAD actions: UI automation and triggers]({{ '/en/features/pad-actions-ui-automation/' | relative_url }})
- [PAD features: UI elements, selectors, and images]({{ '/en/features/pad-features-ui-elements/' | relative_url }})
