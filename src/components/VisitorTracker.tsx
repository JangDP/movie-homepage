"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { getVisitorId, isOwnerBrowser, markOwnerBrowser } from "@/lib/visitor";
import { supabase } from "@/lib/supabase";
import { isLikelyBot, shouldTrackPath, trackSiteVisit, trackTrafficSourceOnce } from "@/lib/visitor-stats";

export function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || !shouldTrackPath(pathname)) {
      return;
    }

    if (typeof window !== "undefined" && isLikelyBot(window.navigator.userAgent)) {
      return;
    }

    if (isOwnerBrowser()) {
      return;
    }

    const visitorId = getVisitorId();

    if (!visitorId) {
      return;
    }

    void (async () => {
      // 관리자 로그인 상태면 운영자 본인이므로 집계에서 제외하고, 이 브라우저를 운영자 브라우저로 표시한다.
      if (supabase) {
        const { data } = await supabase.auth.getSession();
        if (data.session) {
          markOwnerBrowser();
          return;
        }
      }
      await trackSiteVisit({ visitorId, pathname });
      await trackTrafficSourceOnce();
    })();
  }, [pathname]);

  return null;
}
