"use server";

import dbConnect from "@/lib/mongodb";
import VerveApplication from "@/models/Application";
import User from "@/models/User";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function submitApplication(data: any) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || !session.user) {
      return { success: false, error: "Authentication Required" };
    }

    await dbConnect();
    
    // Create detailed application
    const application = await VerveApplication.create({
      userId: session.user.id,
      roleSlug: data.roleSlug,
      personal: data.personal,
      education: data.education,
      experience: data.experience,
      projects: data.projects,
      skills: data.skills,
      links: data.links,
      caAnswers: data.caAnswers,
      referredByCode: data.referredByCode,
    });

    // If there is a referral code, increment the CA's referral count
    if (data.referredByCode) {
      const code = data.referredByCode.trim().toUpperCase();
      const caUser = await User.findOneAndUpdate(
        { referralCode: code, role: 'CA' },
        { $inc: { referralCount: 1 } }
      );
      if (caUser) {
        console.log(`>>> [CA_SYSTEM] Referral count incremented for CA: ${caUser.email}`);
      }
    }

    // Send Application Received Email
    try {
      const { resend } = await import("@/lib/resend");
      const { getApplicationTemplate } = await import("@/lib/mail-templates");
      
      const user = await User.findById(session.user.id).select('name email');
      if (user) {
        // Mail to Candidate
        await resend.emails.send({
          from: 'Verve Nova Careers <contact@vervenovatech.com>',
          to: user.email,
          replyTo: 'careers@vervenovatech.com',
          subject: 'APPLICATION STAGED // VERVE NOVA',
          html: getApplicationTemplate(user.name, data.roleSlug),
        });

        // Notification to Admin (Careers folder)
        await resend.emails.send({
          from: 'Verve Nova Careers <contact@vervenovatech.com>',
          to: 'careers@vervenovatech.com',
          subject: `NEW APPLICATION: ${user.name} // ${data.roleSlug.toUpperCase()}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; background: #09090b; color: white;">
              <h1 style="color: #6366f1;">New Candidate Application</h1>
              <p><strong>Candidate:</strong> ${user.name}</p>
              <p><strong>Email:</strong> ${user.email}</p>
              <p><strong>Role Track:</strong> ${data.roleSlug}</p>
              <hr style="border-color: #ffffff10;" />
              <p><a href="https://vervenovatech.com/admin" style="color: #6366f1;">View in Master Console</a></p>
            </div>
          `,
        });
      }
    } catch (mailError) {
      console.error("Mail Error (Non-blocking):", mailError);
    }

    return { success: true, data: JSON.parse(JSON.stringify(application)) };
  } catch (error: any) {
    console.error("Application Error:", error);
    return { success: false, error: error.message };
  }
}

export async function getApplications() {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    await dbConnect();
    const apps = await VerveApplication.find()
      .populate('userId', 'vn_id full_name email')
      .sort({ createdAt: -1 });

    return { success: true, data: JSON.parse(JSON.stringify(apps)) };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getCandidateData() {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || !session.user) {
      return { success: false, error: "Authentication Required" };
    }

    await dbConnect();
    
    const [user, applications] = await Promise.all([
      User.findById(session.user.id).lean(),
      VerveApplication.find({ userId: session.user.id }).sort({ createdAt: -1 }).lean()
    ]);

    return { 
      success: true, 
      data: { 
        profile: JSON.parse(JSON.stringify(user)),
        applications: JSON.parse(JSON.stringify(applications))
      } 
    };
  } catch (error: any) {
    console.error("Candidate Data Error:", error);
    return { success: false, error: error.message };
  }
}
