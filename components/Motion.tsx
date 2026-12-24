"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {animateSite} from "./motionSite";

export default function Motion(){
  const path=usePathname();
  useEffect(()=>animateSite(),[path]);
  return null;
}
