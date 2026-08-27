// ==============================================================================
// JHARKHAND SOCIETAL INNOVATION COLLABORATION PORTAL - Inter-Module Event Dispatcher
// Event hooks to trigger Module 2 (AI Problem Management FastAPI) and Module 7 (Notifications)
// ==============================================================================

import { ChallengeIntegrationEvent, ChallengeItem } from './types';

export async function dispatchChallengeEvent(event: ChallengeIntegrationEvent): Promise<{ success: boolean; dispatchedTo: string[] }> {
  const dispatchedTo: string[] = [];

  try {
    // 1. Hook for Module 2: AI Problem Management (FastAPI NLP Classifier & Deduplication)
    const aiServiceEndpoint = process.env.AI_PROBLEM_SERVICE_URL;
    if (aiServiceEndpoint) {
      try {
        await fetch(`${aiServiceEndpoint}/api/v1/problems/ingest`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(event)
        });
        dispatchedTo.push('Module 2: AI Problem Management Microservice');
      } catch (err) {
        console.warn('AI Problem Management service offline, event logged:', err);
      }
    } else {
      dispatchedTo.push('Module 2: AI Problem Management (Mock Dispatched)');
    }

    // 2. Hook for Module 7: Notification System (Twilio SMS / FCM Push to Citizen)
    const notificationServiceEndpoint = process.env.NOTIFICATION_SERVICE_URL;
    if (notificationServiceEndpoint) {
      try {
        await fetch(`${notificationServiceEndpoint}/api/v1/notifications/send`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            recipient: event.payload.submitterPhone,
            message: `Govt of Jharkhand: Your challenge "${event.payload.title.slice(0, 40)}..." has been registered with Tracking ID: ${event.payload.trackingId}. Track at portal.`,
            eventType: event.eventType
          })
        });
        dispatchedTo.push('Module 7: Notification Service');
      } catch (err) {
        console.warn('Notification service offline, event logged:', err);
      }
    } else {
      dispatchedTo.push('Module 7: Notification Service (SMS Mock Dispatched)');
    }

    return {
      success: true,
      dispatchedTo
    };
  } catch (error) {
    console.error('Error dispatching integration event:', error);
    return { success: false, dispatchedTo };
  }
}

export function createChallengeSubmittedEvent(challenge: ChallengeItem): ChallengeIntegrationEvent {
  const hasVoiceNote = challenge.attachments.some(a => a.type === 'audio');
  return {
    eventType: 'CHALLENGE_SUBMITTED',
    timestamp: new Date().toISOString(),
    payload: {
      challengeId: challenge.id,
      trackingId: challenge.trackingId,
      title: challenge.title,
      description: challenge.description,
      district: challenge.district,
      coordinates: {
        lat: challenge.latitude,
        lng: challenge.longitude
      },
      domainId: challenge.domainId,
      attachmentsCount: challenge.attachments.length,
      hasVoiceNote,
      submitterPhone: challenge.submitterPhone
    }
  };
}
