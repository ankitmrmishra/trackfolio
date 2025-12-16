import { NextRequest, NextResponse } from "next/server";
import { authClient } from "@/lib/auth-client";
import { walletTable } from "@/db/wallet.schema";

import { db } from "@/index";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";

export async function POST(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  });

  if (!session?.user) {
    return NextResponse.json(
      { success: false, message: "Authentication required" },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { walletaddres, blockchain, provider } = body;

    // check if we are getting all the data from the frontend
    if (!walletaddres || !blockchain || !provider) {
      return NextResponse.json(
        { success: false, message: "Missing required wallet information" },
        { status: 400 }
      );
    }

    // check if the wallet address already exists for the user
    const checkIfWalletAlreadyExist = await db
      .select()
      .from(walletTable)
      .where(
        and(
          eq(walletTable.walletaddres, walletaddres),
          eq(walletTable.userId, session.user.id)
        )
      );

    if (checkIfWalletAlreadyExist.length > 0) {
      return NextResponse.json(
        { success: false, message: "Wallet already linked to this account" },
        { status: 409 }
      );
    } else {
      const walletCreated = await db
        .insert(walletTable)
        .values({
          walletaddres: walletaddres,
          blockchain: blockchain,
          provider: provider,
          createdAt: new Date(),
          userId: session.user.id,
        })
        .returning();

      if (!walletCreated) {
        return NextResponse.json(
          { success: false, message: "Failed to add wallet" },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { success: true, message: "Wallet added successfully" },
        { status: 201 }
      );
    }
  } catch (error) {
    console.error("Insert error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const session = await auth.api.getSession({
    headers: req.headers,
  });

  if (!session?.user) {
    return NextResponse.json(
      { success: false, message: "Authentication required" },
      { status: 401 }
    );
  }

  try {
    const userWallets = await db
      .select()
      .from(walletTable)
      .where(eq(walletTable.userId, session.user.id));

    return NextResponse.json(
      {
        success: true,
        data: userWallets,
        count: userWallets.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Fetch error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch wallets" },
      { status: 500 }
    );
  }
}
