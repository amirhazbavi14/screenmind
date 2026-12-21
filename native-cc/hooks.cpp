#include <string>
#include <vector>

struct Element {
    std::string role;
    std::string name;
    std::string value;
    int x = 0, y = 0, w = 0, h = 0;
};

#ifdef _WIN32
#include <windows.h>
#include <uiautomation.h>

extern "C" int sm_hook_active_window(std::string* out_name) {
    HWND fg = GetForegroundWindow();
    if (!fg) return 0;
    wchar_t buf[512];
    int n = GetWindowTextW(fg, buf, 512);
    if (n <= 0) return 0;
    char nb[1024];
    WideCharToMultiByte(CP_UTF8, 0, buf, n, nb, sizeof(nb), nullptr, nullptr);
    *out_name = std::string(nb);
    return 1;
}
#elif defined(__APPLE__)
#include <ApplicationServices/ApplicationServices.h>

extern "C" int sm_hook_active_window(std::string* out_name) {
    CFArrayRef windows = CGWindowListCopyWindowInfo(kCGWindowListOptionOnScreenOnly, kCGNullWindowID);
    if (!windows) return 0;
    CFDictionaryRef win = (CFDictionaryRef)CFArrayGetValueAtIndex(windows, 0);
    CFStringRef name = (CFStringRef)CFDictionaryGetValue(win, kCGWindowName);
    if (!name) { CFRelease(windows); return 0; }
    char buf[1024];
    CFStringGetCString(name, buf, sizeof(buf), kCFStringEncodingUTF8);
    *out_name = std::string(buf);
    CFRelease(windows);
    return 1;
}
#else
#include <atspi/atspi.h>

extern "C" int sm_hook_active_window(std::string* out_name) {
    AtspiAccessible* desktop = atspi_get_desktop(0);
    if (!desktop) return 0;
    gint n = atspi_accessible_get_child_count(desktop, nullptr);
    for (gint i = 0; i < n; i++) {
        AtspiAccessible* app = atspi_accessible_get_child_at_index(desktop, i, nullptr);
        if (!app) continue;
        gchar* name = atspi_accessible_get_name(app, nullptr);
        if (name && *name) {
            *out_name = std::string(name);
            g_free(name);
            g_object_unref(app);
            g_object_unref(desktop);
            return 1;
        }
        g_free(name);
        g_object_unref(app);
    }
    g_object_unref(desktop);
    return 0;
}
#endif
