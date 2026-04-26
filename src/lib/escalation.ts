import emailjs from '@emailjs/browser';

/**
 * Triggers an SMS / Email alert via EmailJS
 * This is designed to act as an escalation if an incident goes unacknowledged.
 */
export async function triggerEscalationAlert(incidentId: string, category: string, propertyAdminEmail: string) {
  const isMockData = process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://placeholder.supabase.co' || !process.env.NEXT_PUBLIC_SUPABASE_URL;
  
  if (isMockData) {
    console.log(`[ESCALATION MOCK] Triggered EmailJS mock alert to ${propertyAdminEmail} for Incident ${incidentId} (Category: ${category})`);
    return { success: true, message: 'Mock email sent via console.' };
  }

  try {
    // These template IDs would theoretically be set in env vars for the actual deployment.
    // Ensure you configure a template in EmailJS that accepts `incident_id` and `category`.
    const response = await emailjs.send(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'default_service',
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_escalation',
      {
        to_email: propertyAdminEmail,
        incident_id: incidentId,
        category: category,
        message: 'Critical incident unacknowledged beyond threshold. Immediate supervisor intervention required.',
      },
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    );
    
    console.log('Escalation Sent Successfully', response);
    return { success: true, data: response };
  } catch (error) {
    console.error('Failed to trigger escalation alert.', error);
    return { success: false, error };
  }
}
