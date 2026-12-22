package com.kataar;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * Phase 1 view controller. It only resolves template names so the static
 * screens can be previewed in a browser; queue behaviour lives in the browser
 * with clearly marked dummy data.
 * 
 * Multi-store routes added for Phase 2:
 * - Owner: store management, live queue
 * - Customer: store search and detail
 * - Admin: store approval
 */
@Controller
public class PageController {

    @GetMapping("/")
    public String landing() {
        return "index";
    }

    @GetMapping("/login")
    public String login() {
        return "auth/login";
    }

    @GetMapping("/register")
    public String register() {
        return "auth/register";
    }

    @GetMapping({"/dashboard", "/home"})
    public String userHome() {
        return "user/home";
    }

    @GetMapping("/book-token")
    public String bookToken() {
        return "user/book-token";
    }

    @GetMapping("/my-token")
    public String myToken() {
        return "user/my-token";
    }

    @GetMapping("/staff")
    public String staffPanel() {
        return "staff/panel";
    }

    @GetMapping("/admin")
    public String adminDashboard() {
        return "admin/dashboard";
    }

    @GetMapping("/display")
    public String display() {
        return "display";
    }

    /* ---- Multi-store routes ---- */

    @GetMapping("/owner")
    public String ownerDashboard() {
        return "owner/my-stores";
    }

    @GetMapping("/owner/store/add")
    public String addStore() {
        return "owner/add-store";
    }

    @GetMapping("/owner/queue")
    public String liveQueue() {
        return "owner/live-queue/panel";
    }

    @GetMapping("/stores")
    public String storeList() {
        return "user/store-list";
    }

    @GetMapping("/store/{id}")
    public String storeDetail() {
        return "user/store-detail";
    }

    @GetMapping("/admin/stores")
    public String storeApproval() {
        return "admin/store-approval";
    }
}