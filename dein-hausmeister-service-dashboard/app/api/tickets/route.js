import { NextResponse } from "next/server";
import { getTickets, addTicket } from "./data";

export async function GET() {
  const tickets = getTickets();
  return NextResponse.json({ tickets });
}

export async function POST(request) {
  try {
    const body = await request.json();
    if (!body || !body.beschreibung || !body.objekt) {
      return NextResponse.json(
        { error: "Objekt und Beschreibung sind Pflichtfelder." },
        { status: 400 }
      );
    }

    const ticket = addTicket({
      objekt: body.objekt,
      beschreibung: body.beschreibung,
      melderName: body.melderName || "Anonym",
      hasPhoto: !!body.hasPhoto
    });

    const tickets = getTickets();
    return NextResponse.json({ ticket, tickets }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Fehler beim Speichern der Meldung." },
      { status: 500 }
    );
  }
}
