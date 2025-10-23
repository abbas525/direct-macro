<?php

require 'vendor/autoload.php'; // Include the Composer autoloader
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use Dotenv\Dotenv;

// Load environment variables from .env file
$dotenv = Dotenv::createImmutable(__DIR__);
$dotenv->load();

if(empty($_POST['email']) || empty($_POST['name']) || empty($_POST['message']) || empty($_POST['date']) || empty($_POST['time'])){
	echo '{ "alert": "alert-danger", "message": "Please fill complete form" }';
	exit;
}


if ($_SERVER["REQUEST_METHOD"] == "POST") {

	$name = htmlspecialchars($_POST['name']);
    $email = htmlspecialchars($_POST['email']);
    $message = htmlspecialchars($_POST['message']);

    // Collect and sanitize input data
	$to 	= $_POST['email'];
	$name 	= isset($name) ? $_POST['name'] : '-';
	$date 	= isset($_POST['date']) ? $_POST['date'] : '-'; //date
	$time 	= isset($_POST['time']) ? $_POST['time'] : '-'; //time
	$comment = isset($message) ? $_POST['message'] : '-';
	$redirect_url=isset($_POST['redirect']) ? $_POST['redirect'] : '';

    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo '{ "alert": "alert-danger", "message": "Invalid Email" }';
        exit;
    }

	// Enable / Disable SMTP
	$enable_smtp = 'yes'; // yes OR no

	// Email Receiver Address
	$receiver_email = $_ENV['EMAIL_FROM'];

	// Email Receiver Name for SMTP Email
	$receiver_name 	= 'Boss of the World';

	// Email Subject
	$subject = 'Contact form details';

	// User Thank you subject
	$userSubject = 'Thank you for Contacting us';
	
	// Google reCaptcha V3 Key
	$grecaptchav3_secret_key = '';


	$userMessage = '<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Thank You!</title>
  </head>
  <body>
	<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
	  <h2>Thank You!</h2>
	  <p>Hello ,</p>
	  <p>Thank you for subscribing us.</p>
	  <p>Best regards,</p>
	  <p>Direct Macro</p>
	</div>
  </body>
  </html>';

	$message = '
		<html>
		<head>
		<title>HTML email</title>
		</head>
		<body>
		<table width="50%" border="0" align="center" cellpadding="0" cellspacing="0">
		<tr>
		<td colspan="2" align="center" valign="top"><img style="margin-top: 15px; width: 250px;" src="https://recycle.directmacro.com/images/dm-logo.png" ></td>
		</tr>
		<tr>
		<td width="50%" align="right">&nbsp;</td>
		<td align="left">&nbsp;</td>
		</tr>
		<tr>
		<td align="right" valign="top" style="border-top:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 5px 7px 0;">Name:</td>
		<td align="left" valign="top" style="border-top:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 0 7px 5px;">' . $name . '</td>
		</tr>
		<tr>
		<td align="right" valign="top" style="border-top:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 5px 7px 0;">Email:</td>
		<td align="left" valign="top" style="border-top:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 0 7px 5px;">' . $email . '</td>
		</tr>

				<tr>
		<td align="right" valign="top" style="border-top:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 5px 7px 0;">Date:</td>
		<td align="left" valign="top" style="border-top:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 0 7px 5px;">' . $date . '</td>
		</tr>
				<tr>
		<td align="right" valign="top" style="border-top:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 5px 7px 0;">Time:</td>
		<td align="left" valign="top" style="border-top:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 0 7px 5px;">' . $time . '</td>
		</tr>
		<tr>
		<td align="right" valign="top" style="border-top:1px solid #dfdfdf; border-bottom:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 5px 7px 0;">Message:</td>
		<td align="left" valign="top" style="border-top:1px solid #dfdfdf; border-bottom:1px solid #dfdfdf; font-family:Arial, Helvetica, sans-serif; font-size:13px; color:#000; padding:7px 0 7px 5px;">' . nl2br($comment) . '</td>
		</tr>
		</table>
		</body>
		</html>
		';

    // PHPMailer setup
    $mail = new PHPMailer(true);

    try {

        // Server settings
        $mail->isSMTP();
		$mail->Host     = $_ENV['SMTP_HOST'];
		$mail->SMTPAuth = true;
		$mail->Username = $_ENV['SMTP_USERNAME']; 
		$mail->Password = $_ENV['SMTP_PASSWORD']; 
		$mail->SMTPSecure =  $_ENV['SMTP_SECURE'];
		$mail->Port     =  $_ENV['SMTP_PORT']; 

        // Recipients
        $mail->setFrom($receiver_email, $receiver_name);
        $mail->addAddress($receiver_email, $receiver_name); 
        $mail->addReplyTo($receiver_email, $receiver_name);

        // Content
        $mail->isHTML(true); // Set email format to HTML
        $mail->Subject = $subject;
        $mail->Body    = $message;
        //$mail->AltBody = "Name: $name\nEmail: $email\nMessage: $message";

		if ($mail->send()) {

			$mail->clearAddresses();  // Clear previous recipient(s)
			$mail->addAddress($to, $receiver_name);  // Add user's email address
			$mail->Subject = $userSubject;
			$mail->Body    = $userMessage;
			$mail->send();

			// Redirect to success page
			$redirect_page_url =  empty($_POST['redirect']) ? '' : $_POST['redirect'];
			echo $redirect_page_url;
			if (!empty($redirect_page_url)) {
				header("Location: " . $redirect_page_url);
				exit();
			}

			//Success Message
			echo '{ "alert": "alert-success", "message": "Your message has been sent successfully!" }';
		} else {
			//Fail Message
			echo '{ "alert": "alert-danger", "message": "Fail Your message could not been sent!" }';
		}

    } catch (Exception $e) {
        echo '{ "alert": "alert-danger", "message": "Your message could not been sent due to error!" }';
    }
} else {
    echo '{ "alert": "alert-danger", "message": "Your message could not been sent!" }';
}