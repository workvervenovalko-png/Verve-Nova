"use server";

import dbConnect from "@/lib/mongodb";
import VerveApplication from "@/models/Application";
import Contact from "@/models/Contact";
import User from "@/models/User";
import Blog from "@/models/Blog";
import { staticBlogs } from "@/lib/blogs-data";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
export async function getAdminData() {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized access detected." };
    }

    await dbConnect();

    // Auto-expire assessments older than 48 hours
    const fortyEightHoursAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);
    await VerveApplication.updateMany(
      {
        'assessment.status': { $in: ['Pending', 'In Progress'] },
        'assessment.invitedAt': { $lt: fortyEightHoursAgo }
      },
      {
        $set: { 'assessment.status': 'Expired' }
      }
    );

    console.log("Fetching Admin Data (VerveApplication)...");
    const [applications, leads] = await Promise.all([
      VerveApplication.find()
        .select('-links.resumeContent')
        .populate({
          path: 'userId',
          select: 'vn_id name email'
        })
        .sort({ createdAt: -1 })
        .lean(),
      Contact.find()
        .sort({ createdAt: -1 })
        .lean()
    ]);

    console.log("Fetch Complete. App Count:", applications.length);
    const blogs = await Blog.find().sort({ createdAt: -1 }).lean();

    return { 
      success: true, 
      data: { 
        applications: JSON.parse(JSON.stringify(applications)),
        leads: JSON.parse(JSON.stringify(leads)),
        blogs: JSON.parse(JSON.stringify(blogs))
      } 
    };
  } catch (error: any) {
    console.error("Admin Data Error:", error);
    return { success: false, error: error.message };
  }
}

export async function updateApplicationStatus(appId: string, status: string) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    await dbConnect();
    
    let updatePayload: any = { status };
    if (status === 'Assessment') {
      updatePayload['assessment.invitedAt'] = new Date();
      updatePayload['assessment.status'] = 'Pending';
    }

    const app = await VerveApplication.findByIdAndUpdate(appId, updatePayload, { new: true }).populate('userId', 'name email');
    
    // Send Status Update Email (Accepted/Rejected)
    if (app && (status === 'Accepted' || status === 'Rejected')) {
      const targetEmail = (app.userId as any).email;
      console.log(`>>> [MAIL_SYSTEM] Preparing status update for: ${targetEmail} (Status: ${status})`);
      
      try {
        const { resend } = await import("@/lib/resend");
        const { getStatusTemplate } = await import("@/lib/mail-templates");
        
        const mailRes = await resend.emails.send({
          from: 'Verve Nova Tech <careers@vervenovatech.com>',
          to: targetEmail,
          subject: `APPLICATION ${status.toUpperCase()} // VERVE NOVA`,
          html: getStatusTemplate((app.userId as any).name, status),
        });

        console.log(`>>> [MAIL_SYSTEM] Status email sent. Response ID:`, mailRes.data?.id);
      } catch (mailError: any) {
        console.error(">>> [MAIL_SYSTEM] CRITICAL ERROR sending status email:", mailError.message);
      }
    }

    // Send Assessment Invite Email
    if (app && status === 'Assessment') {
      const targetEmail = (app.userId as any).email;
      console.log(`>>> [MAIL_SYSTEM] Preparing assessment invite for: ${targetEmail}`);
      
      try {
        const { resend } = await import("@/lib/resend");
        const { getAssessmentInviteTemplate } = await import("@/lib/mail-templates");
        
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://vervenovatech.com';
        const assessmentLink = `${baseUrl}/assessment/${app._id}`;
        const mailRes = await resend.emails.send({
          from: 'Verve Nova Tech <careers@vervenovatech.com>',
          to: targetEmail,
          subject: `ASSESSMENT ROUND INVITATION // VERVE NOVA`,
          html: getAssessmentInviteTemplate((app.userId as any).name, assessmentLink),
        });

        console.log(`>>> [MAIL_SYSTEM] Assessment email sent. Response ID:`, mailRes.data?.id);
      } catch (mailError: any) {
        console.error(">>> [MAIL_SYSTEM] CRITICAL ERROR sending assessment email:", mailError.message);
      }
    }

    return { success: true };
  } catch (error: any) {
    console.error("Admin Status Update Error:", error);
    return { success: false, error: error.message };
  }
}

export async function resetCandidateAssessment(appId: string) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }
    await dbConnect();

    const app = await VerveApplication.findByIdAndUpdate(appId, {
      $unset: {
        'assessment.score': 1,
        'assessment.totalQuestions': 1,
        'assessment.startedAt': 1,
        'assessment.submittedAt': 1
      },
      $set: {
        'assessment.status': 'Pending',
        'status': 'Assessment'
      }
    }).populate('userId', 'name email');

    if (app) {
      try {
        const { resend } = await import("@/lib/resend");
        const targetEmail = (app.userId as any).email;
        const candidateName = (app.userId as any).name;
        
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://vervenovatech.com';
        const assessmentLink = `${baseUrl}/assessment/${app._id}`;

        const html = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
            <h2 style="color: #000000; text-transform: uppercase; font-weight: 900; letter-spacing: 2px;">Assessment Reset 🔄</h2>
            <p style="color: #4a4a4a; font-size: 16px; line-height: 1.6;">Hi ${candidateName},</p>
            <p style="color: #4a4a4a; font-size: 16px; line-height: 1.6;">As requested, your assessment for the <strong>${app.roleSlug.replace(/-/g, ' ')}</strong> role has been successfully reset.</p>
            <p style="color: #4a4a4a; font-size: 16px; line-height: 1.6;">You can now attempt it again using your unique link:</p>
            <a href="${assessmentLink}" style="display: inline-block; background-color: #4f46e5; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 6px; font-weight: bold; margin-top: 10px; margin-bottom: 20px;">Retake Assessment</a>
            <p style="color: #4a4a4a; font-size: 14px; line-height: 1.6;">Best of luck!<br>&mdash; Team Verve Nova</p>
          </div>
        `;

        await resend.emails.send({
          from: 'Verve Nova Tech <careers@vervenovatech.com>',
          to: targetEmail,
          subject: "ASSESSMENT RESET // VERVE NOVA",
          html: html,
        });
      } catch (err) {
        console.error("Failed to send reset email:", err);
      }
    }

    return { success: true };
  } catch (error: any) {
    console.error("Assessment Reset Error:", error);
    return { success: false, error: error.message };
  }
}

export async function requestCandidateDocuments(appId: string) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }
    await dbConnect();

    const app = await VerveApplication.findById(appId).populate('userId', 'name email');
    if (!app) return { success: false, error: "Application not found." };

    const targetEmail = (app.userId as any).email;
    const candidateName = (app.userId as any).name;
    
    const { resend } = await import("@/lib/resend");
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 8px;">
        <h2 style="color: #000000; text-transform: uppercase; font-weight: 900; letter-spacing: 2px;">DOCUMENT REQUEST 📄</h2>
        <p style="color: #4a4a4a; font-size: 16px; line-height: 1.6;">Hi ${candidateName},</p>
        <p style="color: #4a4a4a; font-size: 16px; line-height: 1.6;">Congratulations once again on your selection for the <strong>${app.roleSlug.replace(/-/g, ' ')}</strong> role at Verve Nova Tech!</p>
        <p style="color: #4a4a4a; font-size: 16px; line-height: 1.6;">To proceed with your onboarding and document generation (Offer Letter/Joining Letter), we require the following details from you as soon as possible:</p>
        <ul style="color: #4a4a4a; font-size: 16px; line-height: 1.6; font-weight: bold;">
          <li>A clear scanned copy of your Government ID (Aadhar/PAN) or your valid College ID.</li>
          <li>A clean, professional photograph of yourself.</li>
        </ul>
        <p style="color: #4a4a4a; font-size: 16px; line-height: 1.6;">Please reply directly to this email and attach the requested documents so our HR team can verify and issue your credentials.</p>
        <p style="color: #4a4a4a; font-size: 14px; line-height: 1.6;">Welcome aboard!<br>&mdash; HR Team, Verve Nova</p>
      </div>
    `;

    await resend.emails.send({
      from: 'Verve Nova Tech <careers@vervenovatech.com>',
      to: targetEmail,
      subject: "ACTION REQUIRED: SUBMIT ID & PHOTO // VERVE NOVA",
      html: html,
      replyTo: process.env.SMTP_TO || process.env.SMTP_USER || 'contact@vervenovatech.com'
    });

    return { success: true };
  } catch (error: any) {
    console.error("Document Request Error:", error);
    return { success: false, error: error.message };
  }
}

export async function scheduleInterview(appId: string, interviewDate?: string, interviewTime?: string, interviewLink?: string, interviewerEmailsStr?: string, triggerEmail: boolean = false) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    let parsedEmails: string[] = [];
    if (interviewerEmailsStr) {
      parsedEmails = interviewerEmailsStr.split(',').map(e => e.trim()).filter(e => e !== '');
      if (parsedEmails.length > 5) {
        return { success: false, error: "Maximum 5 interviewers allowed." };
      }
    }

    await dbConnect();
    const update: any = { status: 'Interviewing' };
    if (interviewDate) update.interviewDate = new Date(interviewDate);
    if (interviewTime !== undefined) update.interviewTime = interviewTime;
    if (interviewLink !== undefined) update.interviewLink = interviewLink;
    if (parsedEmails.length > 0) update.interviewerEmails = parsedEmails;

    console.log(">>> [ADMIN_SYSTEM] Updating Interview Details:", { appId, update, triggerEmail });
    const app = await VerveApplication.findByIdAndUpdate(appId, update, { new: true }).populate('userId', 'name email vnId');
    
    // Send Interview Email ONLY if explicitly triggered
    if (triggerEmail && app && interviewDate) {
      const targetEmail = (app.userId as any).email;
      const candidateName = (app.userId as any).name;
      const vnId = (app.userId as any).vnId || "VN-PENDING";
      const roleTrack = app.roleSlug ? app.roleSlug.replace(/-/g, ' ').toUpperCase() : "GENERAL";
      
      console.log(`>>> [MAIL_SYSTEM] Manual trigger received. Initiating interview protocol for: ${targetEmail}`);

      try {
        const { resend } = await import("@/lib/resend");
        const { getInterviewTemplate, getInterviewerBriefTemplate } = await import("@/lib/mail-templates");
        
        // Format date and time
        const dateObj = new Date(interviewDate);
        const dateStr = dateObj.toLocaleDateString('en-US', { 
            timeZone: 'Asia/Kolkata', 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        const formatTime12Hour = (time24?: string) => {
            if (!time24) return "Time to be decided";
            if (time24.toLowerCase().includes("am") || time24.toLowerCase().includes("pm")) return time24;
            const parts = time24.split(':');
            if (parts.length < 2) return time24;
            let hours = parseInt(parts[0], 10);
            const minutes = parts[1];
            if (isNaN(hours)) return time24;
            const ampm = hours >= 12 ? 'PM' : 'AM';
            hours = hours % 12;
            hours = hours ? hours : 12;
            return `${hours}:${minutes} ${ampm}`;
        };
        const timeStr = formatTime12Hour(interviewTime);
        const combinedDateTimeStr = `${dateStr} at ${timeStr}`;
        
        // 1. Send to Candidate
        const mailRes = await resend.emails.send({
          from: 'Verve Nova Tech <careers@vervenovatech.com>',
          to: targetEmail,
          subject: 'INTERVIEW PROTOCOL INITIALIZED // VERVE NOVA',
          html: getInterviewTemplate(candidateName, combinedDateTimeStr, interviewLink),
        });
        
        if (mailRes.error) {
            throw new Error(`Candidate Mail Error: ${mailRes.error.message}`);
        }
        console.log(`>>> [MAIL_SYSTEM] Interview mail dispatched to Candidate. Response ID:`, mailRes.data?.id);

        // 2. Send to Interviewers
        if (parsedEmails.length > 0) {
          console.log(`>>> [MAIL_SYSTEM] Sending Brief to Interviewers:`, parsedEmails);
          
          for (const email of parsedEmails) {
              // Wait 600ms between requests to avoid Resend 2 req/sec rate limit
              await new Promise(resolve => setTimeout(resolve, 600));
              
              const briefMailRes = await resend.emails.send({
                from: 'Verve Nova Tech <careers@vervenovatech.com>',
                to: email,
                subject: `INTERVIEW SCHEDULED: ${candidateName} // VERVE NOVA`,
                html: getInterviewerBriefTemplate(candidateName, targetEmail, vnId, roleTrack, combinedDateTimeStr, interviewLink || "TBD"),
              });
              
              if (briefMailRes.error) {
                  throw new Error(`Failed to send to interviewer ${email}: ${briefMailRes.error.message}`);
              }
              console.log(`>>> [MAIL_SYSTEM] Interviewer brief dispatched to ${email}. Response ID:`, briefMailRes.data?.id);
          }
        }

      } catch (mailError: any) {
        console.error(">>> [MAIL_SYSTEM] CRITICAL ERROR sending interview mail:", mailError.message);
        return { success: false, error: `Mail System Error: ${mailError.message}` };
      }
    } else if (triggerEmail) {
        console.log(">>> [MAIL_SYSTEM] Email skipped despite trigger: App or InterviewDate missing", { hasApp: !!app, hasDate: !!interviewDate });
    } else {
        console.log(">>> [MAIL_SYSTEM] Background update complete. Email pending manual trigger.");
    }

    revalidatePath('/admin');
    return { success: true };
  } catch (error: any) {
    console.error("Admin Interview Update Error:", error);
    return { success: false, error: error.message };
  }
}

export async function createBlog(data: { title: string; excerpt: string; content: string; coverImage?: string }) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    await dbConnect();
    
    // Simple slug generation
    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newBlog = new Blog({
      ...data,
      slug,
      createdAt: new Date(),
    });

    await newBlog.save();
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteBlog(blogId: string) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    await dbConnect();
    await Blog.findByIdAndDelete(blogId);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getPublicBlogs() {
  try {
    await dbConnect();
    const dbBlogs = await Blog.find().sort({ createdAt: -1 }).lean();
    if (dbBlogs && dbBlogs.length > 0) {
      const dbSlugs = new Set(dbBlogs.map((b: any) => b.slug));
      const remainingStatic = staticBlogs.filter(b => !dbSlugs.has(b.slug));
      return { success: true, data: [...JSON.parse(JSON.stringify(dbBlogs)), ...remainingStatic] };
    }
    return { success: true, data: staticBlogs };
  } catch (error: any) {
    // Graceful fallback to staticBlogs if MongoDB fails
    return { success: true, data: staticBlogs };
  }
}

export async function getBlogBySlug(slug: string) {
  try {
    await dbConnect();
    const blog = await Blog.findOne({ slug }).lean();
    if (blog) {
      return { success: true, data: JSON.parse(JSON.stringify(blog)) };
    }
  } catch (error: any) {
    console.warn("MongoDB blog lookup error, falling back to static:", error?.message);
  }

  const fallback = staticBlogs.find((b) => b.slug === slug);
  if (fallback) {
    return { success: true, data: fallback };
  }
  return { success: false, error: "Blog not found" };
}

export async function searchCandidateByVnId(vnId: string) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    await dbConnect();
    // Assuming vn_id is typically uppercase, but we can make it case-insensitive if needed. Let's do exact match first as it's generated by us.
    const user = await User.findOne({ vn_id: vnId.trim() }).select('name email vn_id role').lean();
    
    if (!user) {
      return { success: false, error: "No candidate found with this VN-ID." };
    }

    return { success: true, data: JSON.parse(JSON.stringify(user)) };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function issueDocument(formData: FormData) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    const email = formData.get('email') as string;
    const name = formData.get('name') as string;
    const docType = formData.get('docType') as string; // 'offer_letter' or 'certificate'
    const file = formData.get('file') as File;

    if (!email || !name || !docType || !file) {
      return { success: false, error: "Missing required fields." };
    }

    // Convert File to Buffer for Resend
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { resend } = await import("@/lib/resend");
    const { getHumanDocumentTemplate, getHumanCertificateTemplate } = await import("@/lib/mail-templates");

    console.log(`>>> [MAIL_SYSTEM] Attempting to dispatch ${docType} to ${email}`);

    let htmlContent = "";
    let subject = "";
    const startDate = new Date().toLocaleDateString(); // Default to today for manual issuance

    if (docType === "offer_letter") {
      htmlContent = getHumanDocumentTemplate(name, "Web Development", startDate, "MANUAL-DOC", "Offer Letter");
      subject = "Internship Offer Letter // Verve Nova";
    } else if (docType === "certificate") {
      htmlContent = getHumanCertificateTemplate(name, "Web Development", "MANUAL-DOC");
      subject = "Internship Certificate // Verve Nova";
    } else {
      return { success: false, error: "Invalid document type." };
    }

    const mailRes = await resend.emails.send({
      from: 'Verve Nova Technologies <onboarding@vervenovatech.com>',
      to: email,
      subject: subject,
      html: htmlContent,
      replyTo: process.env.SMTP_TO || process.env.SMTP_USER || 'contact@vervenovatech.com',
      attachments: [
        {
          filename: file.name,
          content: buffer,
        }
      ]
    });

    console.log(`>>> [MAIL_SYSTEM] Document dispatched. Response ID:`, mailRes.data?.id);

    return { success: true };
  } catch (error: any) {
    console.error(">>> [MAIL_SYSTEM] CRITICAL ERROR in issueDocument:", error);
    return { success: false, error: error.message || "Failed to process document issuance." };
  }
}

export async function generateDocument(appId: string, docType: string, metadata: any) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    await dbConnect();
    const app = await VerveApplication.findById(appId).populate('userId', 'name email vn_id');
    if (!app) return { success: false, error: "Application not found." };

    // Generate Verification ID: VN-[DOMAIN]-[YEAR]-[SEQ]
    const domain = metadata.domain || "WD";
    const year = new Date().getFullYear();
    const count = (app.documents?.length || 0) + 1;
    const seq = String(count).padStart(3, '0');
    const verificationId = `VN-${domain.toUpperCase()}-${year}-${seq}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

    const newDoc = {
      type: docType === 'offer_letter' ? 'Offer Letter' : docType === 'certificate' ? 'Certificate' : 'Joining Letter',
      verificationId,
      issuedAt: new Date(),
      metadata: {
        ...metadata,
        domain: metadata.domainName || "Web Development"
      }
    };

    await VerveApplication.findByIdAndUpdate(appId, {
      $push: { documents: newDoc }
    });

    // Send Notification Email
    try {
      const { resend } = await import("@/lib/resend");
      const { getHumanDocumentTemplate, getHumanCertificateTemplate } = await import("@/lib/mail-templates");
      const targetEmail = (app.userId as any).email;
      const targetName = (app.userId as any).name;
      const domainName = newDoc.metadata.domain;
      const startDate = newDoc.metadata.startDate || new Date().toLocaleDateString();
      
      const docName = newDoc.type.toUpperCase();
      
      let emailHtml = "";
      if (newDoc.type === 'Certificate') {
        emailHtml = getHumanCertificateTemplate(targetName, domainName, verificationId);
      } else {
        emailHtml = getHumanDocumentTemplate(targetName, domainName, startDate, verificationId, newDoc.type);
      }
      
      const candidateMailRes = await resend.emails.send({
        from: 'Verve Nova Technologies <onboarding@vervenovatech.com>',
        to: targetEmail,
        subject: `Internship ${newDoc.type} // Verve Nova`,
        html: emailHtml,
        replyTo: process.env.SMTP_TO || process.env.SMTP_USER || 'contact@vervenovatech.com'
      });

      if (candidateMailRes.error) {
        console.error(">>> [MAIL_SYSTEM] Candidate Mail Error:", candidateMailRes.error);
        return { success: false, error: candidateMailRes.error.message };
      }

      // Admin CC Notification
      await resend.emails.send({
        from: 'Verve Nova Tech <contact@vervenovatech.com>',
        to: process.env.SMTP_TO || process.env.SMTP_USER || 'contact@vervenovatech.com',
        subject: `DOC ISSUED: ${docName} // ${targetName}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; color: #333;">
            <h2>Document Issuance Log</h2>
            <p><strong>Candidate:</strong> ${targetName}</p>
            <p><strong>Document:</strong> ${newDoc.type}</p>
            <p><strong>ID:</strong> ${verificationId}</p>
            <p><a href="https://vervenovatech.com/verify/${verificationId}">View Record</a></p>
          </div>
        `,
      });
    } catch (mailError) {
      console.error("Mail Dispatch Error:", mailError);
    }

    return { success: true, verificationId };
  } catch (error: any) {
    console.error("Generate Document Error:", error);
    return { success: false, error: error.message };
  }
}

export async function resendLastChanceAssessment(appId: string) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    await dbConnect();
    
    const updatePayload: any = { 
      status: 'Assessment',
      'assessment.invitedAt': new Date(),
      'assessment.status': 'Pending',
      'assessment.deadlineHours': 8
    };

    const app = await VerveApplication.findByIdAndUpdate(appId, updatePayload, { new: true }).populate('userId', 'name email');
    
    if (app) {
      const targetEmail = (app.userId as any).email;
      console.log(`>>> [MAIL_SYSTEM] Preparing Last Chance Assessment Invite for: ${targetEmail}`);
      
      try {
        const { resend } = await import("@/lib/resend");
        const { getLastChanceAssessmentTemplate } = await import("@/lib/mail-templates");
        
        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://vervenovatech.com';
        const assessmentLink = `${baseUrl}/assessment/${app._id}`;
        const mailRes = await resend.emails.send({
          from: 'Verve Nova Tech <careers@vervenovatech.com>',
          to: targetEmail,
          subject: `URGENT: LAST CHANCE ASSESSMENT (8 HOURS) // VERVE NOVA`,
          html: getLastChanceAssessmentTemplate((app.userId as any).name, assessmentLink),
        });

        console.log(`>>> [MAIL_SYSTEM] Last Chance email sent. Response ID:`, mailRes.data?.id);
      } catch (mailError: any) {
        console.error(">>> [MAIL_SYSTEM] CRITICAL ERROR sending Last Chance email:", mailError.message);
      }
    }

    return { success: true };
  } catch (error: any) {
    console.error("Resend Last Chance Assessment Error:", error);
    return { success: false, error: error.message };
  }
}

export async function generateCACredentials(appId: string) {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || session.user?.role?.toUpperCase() !== 'ADMIN') {
      return { success: false, error: "Unauthorized" };
    }

    await dbConnect();
    
    const app = await VerveApplication.findById(appId).populate('userId', 'name email');
    if (!app || !app.userId) {
      return { success: false, error: "Application or User not found." };
    }

    const user = app.userId as any;
    
    // Check if already a CA
    if (user.role === 'CA') {
      return { success: false, error: "User is already a Campus Ambassador." };
    }

    // Generate credentials
    const password = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-4).toUpperCase();
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const initials = user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase();
    const uniqueSuffix = Math.random().toString(36).slice(-4).toUpperCase();
    const referralCode = `VNT-CA-${initials}-${uniqueSuffix}`;

    // Update User
    await User.findByIdAndUpdate(user._id, {
      role: 'CA',
      password: hashedPassword,
      referralCode: referralCode,
      referralCount: 0
    });

    // Send Email
    const { resend } = await import("@/lib/resend");
    const { getCACredentialTemplate } = await import("@/lib/mail-templates");
    
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://vervenovatech.com';
    const loginLink = `${baseUrl}/careers/auth`;

    const mailRes = await resend.emails.send({
      from: 'Verve Nova Tech <careers@vervenovatech.com>',
      to: user.email,
      subject: 'CAMPUS AMBASSADOR CREDENTIALS // VERVE NOVA',
      html: getCACredentialTemplate(user.name, user.email, password, loginLink, referralCode),
    });

    console.log(`>>> [MAIL_SYSTEM] CA Credentials sent to ${user.email}. Response ID: `, mailRes.data?.id);

    return { success: true, message: "Credentials generated and sent." };
  } catch (error: any) {
    console.error("CA Credentials Generation Error:", error);
    return { success: false, error: error.message };
  }
}

export async function getCADashboardData() {
  try {
    const session = await getServerSession(authOptions) as any;
    if (!session || (session.user?.role !== 'CA' && session.user?.role?.toUpperCase() !== 'ADMIN')) {
      return { success: false, error: "Unauthorized access detected." };
    }

    await dbConnect();

    // 1. Get the current CA's data
    const currentUser = await User.findById(session.user.id).select('name email referralCode referralCount').lean();
    
    // 2. Get the Leaderboard (Top 10 CAs by referralCount)
    const leaderboard = await User.find({ role: 'CA' })
      .select('name referralCount')
      .sort({ referralCount: -1 })
      .limit(10)
      .lean();

    return { 
      success: true, 
      data: {
        caData: JSON.parse(JSON.stringify(currentUser)),
        leaderboard: JSON.parse(JSON.stringify(leaderboard))
      }
    };
  } catch (error: any) {
    console.error("CA Dashboard Data Error:", error);
    return { success: false, error: error.message };
  }
}
