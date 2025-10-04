const express = require('express');
// const router = express.Router();
const router = express.Router({ mergeParams: true });
const Listing = require("../models/listing");
const Booking = require("../models/booking.js")
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require("../utils/ExpressError.js")
const {listingSchema} = require("../schema.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js");
const User = require("../models/user");
const PDFDocument = require('pdfkit');

router.get("/new", isLoggedIn,async (req, res) => {
   
    const { id } = req.params;
     const listing = await Listing.findById(id);
      if (!listing) {
    req.flash("error", "Listing not found");
    return res.redirect("/listings"); 
  }
    res.render("bookings/bookingform", {listing ,currUser: req.user});
});

router.post("/", isLoggedIn, wrapAsync(async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing not found.");
    return res.redirect("/listings");
  }

  const { phone, email, identityType, address, preferredDate, preferredTime,visitorName,
    visitorAge } = req.body;
  const { name, age } = req.body.visitors || {};

  const visitors = [];

if (Array.isArray(visitorName) && Array.isArray(visitorAge)) {
  for (let i = 0; i < visitorName.length; i++) {
    visitors.push({ name: visitorName[i], age: parseInt(visitorAge[i], 10) });
  }
} else if (visitorName && visitorAge) {
  visitors.push({ name: visitorName, age: parseInt(visitorAge, 10) });
} else {
  req.flash("error", "Invalid visitor information.");
  return res.redirect(`/listings/${id}`);
}

  const booking = new Booking({
    owner: req.user._id,
    listing: listing._id,
    visitors,
    phone,
    email,
    identityType,
    address,
    preferredDate,
    preferredTime
  });

  await booking.save();

  req.flash("success", "Booking information saved, kindly preview and pay!");
  res.redirect(`/listings/${id}/bookings/${booking._id}/preview`);
}));


router.get("/:bookingId/preview",
  isLoggedIn,
  wrapAsync(async (req, res) => {
    const { id, bookingId } = req.params;

    // fetch listing + booking
    const listing  = await Listing.findById(id);
    const booking  = await Booking.findById(bookingId).populate("listing");
    
    if (!listing || !booking) {
      req.flash("error", "Booking preview not found.");
      return res.redirect("/listings");
    }

    res.render("bookings/preview", { listing, booking, currUser: req.user });
  })
);
// DELETE route
router.delete('/:bookingId', isLoggedIn, wrapAsync(async (req, res) => {
    const { bookingId } = req.params;
    await Booking.findByIdAndDelete(bookingId);
    req.flash('success', 'Booking cancelled successfully');
    res.redirect('/dashboard');
}));

router.get("/tickets",isLoggedIn, wrapAsync(async (req,res)=>{
  const { id } = req.params;
  const listing = await Listing.findById(id);
   if (!listing) {
    req.flash('error', 'Listing not found');
    return res.redirect('/listings');
  }
   if (!listing.owner.equals(req.user._id)) {
    req.flash('error', 'You are not authorized to view ticket data');
    return res.redirect(`/listings/${id}`);
  }
    const bookings = await Booking.find({ listing: id }).populate("owner").populate("listing");

  res.render('bookings/tickets', { listing, bookings });
})
)

router.get('/download-ticket/:bookingId', async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findById(bookingId)
      .populate('owner')
      .populate('listing');

    if (!booking) {
      return res.status(404).send('Booking not found');
    }

    const doc = new PDFDocument({ margin: 50 });

    // === Headers for PDF download ===
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="MuseMate-Ticket_${booking.owner.username}.pdf"`
    );

    doc.pipe(res);

    // === COLORS & STYLES ===
    const primary = '#2563eb';
    const accent = '#f59e0b';
    const lightGray = '#f3f4f6';
    const textDark = '#1f2937';
    const muted = '#6b7280';

    const pageWidth = doc.page.width;
    const margin = 50;
    const contentWidth = pageWidth - margin * 2;

    // === HEADER ===
    doc.fillColor(primary)
      .roundedRect(margin, margin, contentWidth, 70, 10)
      .fill();

    doc.fillColor("white")
      .font("Helvetica-Bold")
      .fontSize(24)
      .text("MuseMate Ticket", margin, margin + 20, {
        align: "center",
        width: contentWidth,
      });

    let y = margin + 100;

    // === Booking Info Box ===
    doc.fillColor(primary)
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("BOOKING REFERENCE", margin, y);

    doc.fillColor(textDark)
      .font("Helvetica")
      .fontSize(16)
      .text(`#${booking._id.toString().slice(-8).toUpperCase()}`, margin, y + 15);

    y += 50;

    // === Details: Guest, Date, Experience ===
    const leftX = margin;
    const rightX = margin + contentWidth / 2;

    doc.fillColor(primary).font("Helvetica-Bold").fontSize(12).text("GUEST", leftX, y);
    doc.fillColor(textDark).font("Helvetica").fontSize(14).text(booking.owner.username, leftX, y + 15);

    doc.fillColor(primary).font("Helvetica-Bold").fontSize(12).text("DATE BOOKED", rightX, y);
    doc.fillColor(textDark).font("Helvetica").fontSize(14).text(new Date(booking.createdAt).toDateString(), rightX, y + 15);

    y += 50;

    doc.fillColor(primary).font("Helvetica-Bold").fontSize(12).text("EXPERIENCE", leftX, y);
    doc.fillColor(textDark).font("Helvetica").fontSize(14).text(booking.listing.title, leftX, y + 15, {
      width: contentWidth / 2 - 20,
    });

    // === Visitor List ===
    y += 60;
    doc.fillColor(primary).font("Helvetica-Bold").fontSize(12).text("VISITORS", leftX, y);
    y += 20;

    booking.visitors.forEach((v, i) => {
      doc.fillColor(textDark)
        .font("Helvetica")
        .fontSize(12)
        .text(`${i + 1}. ${v.name} (Age: ${v.age})`, leftX + 10, y);
      y += 18;
    });

    // === Total Price ===
    y += 20;
    const amount = booking.listing.price * booking.visitors.length * 1.10;

    doc.fillColor(accent)
      .roundedRect(leftX, y, contentWidth - 20, 40, 6)
      .fill();

    doc.fillColor("white")
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("TOTAL AMOUNT", leftX + 10, y + 8);

    doc.font("Helvetica-Bold")
      .fontSize(18)
      .text(`₹${amount.toFixed(2)}`, leftX + 10, y + 22);

    y += 60;

    // === Note / Terms ===
    doc.fillColor(muted)
      .font("Helvetica")
      .fontSize(10)
      .text("* Includes taxes and service charges", leftX + 10, y);

    y += 30;

    doc.fillColor(muted)
      .font("Helvetica")
      .fontSize(10)
      .text("Present this ticket at the venue. Valid for one-time use only.", leftX + 10, y, {
        align: "center",
        width: contentWidth - 20,
      });

    // === (Optional) QR Code Placeholder ===
    // You can integrate 'qr-image' or 'qrcode' npm module and use `doc.image(...)` to draw it.

    // === Decorative Circle ===
    doc.fillColor(accent).circle(margin + 5, margin + 5, 4).fill();
    doc.fillColor(accent).circle(pageWidth - margin - 5, margin + 5, 4).fill();

    // Finalize
    doc.end();
  } catch (err) {
    console.error(err);
    res.status(500).send('Error generating ticket');
  }
});

module.exports = router;