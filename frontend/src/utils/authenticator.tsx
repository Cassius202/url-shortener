"use client";

import {useEffect} from "react";
import {useAuthStore} from "@/stores/useAuthStore";
import { getCurrentUser } from "@/actions/users";
import { User } from "@/constants/types";
const Authenticator = () => {
  const {setUser, setLoading} = useAuthStore();

  useEffect(() => {
    const getUser = async () => {
      setLoading(true);
      //fallback call
      setTimeout(() => {
        setLoading(false);
      }, 5000);

      const result = await getCurrentUser();

      if (!result.success || !result.data) {
        setLoading(false);
        setUser(null);
        return;
      }
      
      const user : User = result.data;

      setUser(user);
      setLoading(false);
    };

    getUser();
  }, []);

  return null;
}

export default Authenticator;